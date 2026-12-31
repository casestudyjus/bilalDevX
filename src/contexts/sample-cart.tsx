import { auth, db } from '@/services/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, doc, onSnapshot, runTransaction } from 'firebase/firestore';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

type StoredItem = { id: number; quantity: number };
type CartItem = StoredItem & { title: string; price: number; thumbnail: string; available: boolean };
function readItem(data: unknown): StoredItem {
  const item = data as StoredItem | null;
  if (!item || !Number.isSafeInteger(item.id) || item.id < 1 ||
    !Number.isSafeInteger(item.quantity) || item.quantity < 1) {
    throw new Error('Invalid cart data');
  }
  return { id: item.id, quantity: item.quantity };
}

async function loadProduct(item: StoredItem, signal: AbortSignal): Promise<CartItem> {
  const response = await fetch(`https://dummyjson.com/products/${item.id}`, { signal });
  if (response.status === 404) {
    return { ...item, title: `Product #${item.id} is unavailable`, price: 0, thumbnail: '', available: false };
  }
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const product = await response.json();
  if (product.id !== item.id || typeof product.title !== 'string' ||
    typeof product.price !== 'number' || !Number.isFinite(product.price) ||
    typeof product.thumbnail !== 'string') throw new Error('Invalid product data');
  return { ...item, title: product.title, price: product.price, thumbnail: product.thumbnail, available: true };
}

type CartStatus = 'loading' | 'ready' | 'error';
type SampleCart = {
  items: CartItem[];
  authReady: boolean;
  signedIn: boolean;
  cartStatus: CartStatus;
  cartError: string;
  saving: boolean;
  retryCart: () => void;
  addItem: (id: number) => Promise<void>;
  changeQuantity: (id: number, change: number) => Promise<void>;
  removeItem: (id: number) => Promise<void>;
};

const CartContext = createContext<SampleCart | null>(null);

export function SampleCartProvider({ children }: { children: ReactNode }) {
  const [userId, setUserId] = useState<string | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [cart, setCart] = useState<{ userId: string; attempt: number; items: CartItem[]; status: CartStatus; error: string } | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [saving, setSaving] = useState(false);
  const savingRef = useRef(false);

  useEffect(() => onAuthStateChanged(auth, (user) => {
    if (!user) setCart(null);
    setUserId(user?.uid ?? null);
    setAuthReady(true);
  }), []);

  useEffect(() => {
    if (!userId) return;
    const currentUserId = userId;
    let active = true;
    let controller: AbortController | undefined;
    let requestNumber = 0;
    // Giữ thông tin sản phẩm đã tải để đổi số lượng không tải lại toàn bộ API.
    const products = new Map<number, Pick<CartItem, 'title' | 'price' | 'thumbnail' | 'available'>>();
    function showError(error: unknown) {
      if (!active) return;
      console.error('Không tải được giỏ hàng:', error);
      setCart({ userId: currentUserId, attempt, items: [], status: 'error', error: 'Could not load your cart or product details. Check your connection and Firestore permissions.' });
    }
    // Mỗi sản phẩm là một document trong carts/{uid}/items.
    const unsubscribe = onSnapshot(collection(db, 'carts', currentUserId, 'items'), async snapshot => {
      controller?.abort();
      controller = new AbortController();
      const currentController = controller;
      const request = ++requestNumber;
      try {
        const savedItems = snapshot.docs.map(itemDoc => {
          const item = readItem(itemDoc.data());
          if (itemDoc.id !== String(item.id)) throw new Error('Invalid product ID');
          return item;
        });
        // Khi chỉ đổi số lượng, dùng lại thông tin đã có và cập nhật ngay.
        if (savedItems.every(item => products.has(item.id))) {
          const items = savedItems.map(item => ({ ...item, ...products.get(item.id)! }));
          if (active) setCart({ userId: currentUserId, attempt, items, status: 'ready', error: '' });
          return;
        }
        if (active) setCart({ userId: currentUserId, attempt, items: [], status: 'loading', error: '' });
        // Chỉ sản phẩm chưa có thông tin mới cần tải từ API.
        const items = await Promise.all(savedItems.map(item => {
          const product = products.get(item.id);
          return product ? { ...item, ...product } : loadProduct(item, currentController.signal);
        }));
        if (active && request === requestNumber) {
          items.forEach(item => products.set(item.id, { title: item.title, price: item.price, thumbnail: item.thumbnail, available: item.available }));
          setCart({ userId: currentUserId, attempt, items, status: 'ready', error: '' });
        }
      } catch (error) {
        if (!currentController.signal.aborted && request === requestNumber) showError(error);
      }
    }, error => {
      controller?.abort();
      requestNumber++;
      showError(error);
    });
    return () => { active = false; controller?.abort(); unsubscribe(); };
  }, [userId, attempt]);

  const activeCart = userId && cart?.userId === userId && cart.attempt === attempt ? cart : null;
  const items = activeCart?.items ?? [];
  const cartStatus = userId ? activeCart?.status ?? 'loading' : 'ready';

  async function updateCart(id: number, update: (item: StoredItem | null) => StoredItem | null) {
    if (!userId || auth.currentUser?.uid !== userId) throw new Error('Please sign in to use your cart.');
    if (cartStatus !== 'ready') throw new Error('Cart is not ready.');
    if (savingRef.current) throw new Error('Please wait for the previous cart update.');
    savingRef.current = true;
    setSaving(true);
    try {
      const itemRef = doc(db, 'carts', userId, 'items', String(id));
      // Transaction chỉ cập nhật document sản phẩm đang chọn.
      await runTransaction(db, async transaction => {
        const snapshot = await transaction.get(itemRef);
        const currentItem = snapshot.exists() ? readItem(snapshot.data()) : null;
        if (currentItem && currentItem.id !== id) throw new Error('Invalid product ID');
        const updated = update(currentItem);
        if (updated) transaction.set(itemRef, updated);
        else if (snapshot.exists()) transaction.delete(itemRef);
      });
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  }

  async function addItem(id: number) {
    await updateCart(id, current => current
      ? { ...current, quantity: current.quantity + 1 }
      : { id, quantity: 1 });
  }

  async function changeQuantity(id: number, change: number) {
    await updateCart(id, current => {
      if (!current) throw new Error('Product no longer exists in cart');
      return { ...current, quantity: Math.max(1, current.quantity + change) };
    });
  }

  async function removeItem(id: number) {
    await updateCart(id, () => null);
  }

  return <CartContext.Provider value={{ items, authReady, signedIn: !!userId, cartStatus, cartError: activeCart?.error ?? '', saving, retryCart: () => setAttempt(value => value + 1), addItem, changeQuantity, removeItem }}>{children}</CartContext.Provider>;
}

export function useSampleCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error('useSampleCart requires SampleCartProvider');
  return cart;
}
