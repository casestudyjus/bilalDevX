import { createContext, useContext, useState, type ReactNode } from 'react';

const initialItems = [
  { id: 'camera', name: 'Camera Canon EOS M50 Kit', details: 'Matrix: 25 Mpx\nBrand: Canon', price: 1156, quantity: 1, image: require('../../assets/images/shop/items/11.jpg') },
  { id: 'memory', name: 'ADATA Premier ONE microSDXC', details: 'Size: 256 GB\nBrand: ADATA', price: 149.97, quantity: 1, image: require('../../assets/images/shop/items/10.jpg') },
  { id: 'headset', name: 'Logitec headset for gaming', details: 'Version: CUH-ZCT2E\nBrand: Sony', price: 98, quantity: 1, image: require('../../assets/images/shop/items/9.jpg') },
];

type CartItem = (typeof initialItems)[number];
type SampleCart = { items: CartItem[]; changeQuantity: (id: string, change: number) => void; removeItem: (id: string) => void };
const CartContext = createContext<SampleCart | null>(null);

export function SampleCartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState(initialItems);
  function changeQuantity(id: string, change: number) {
    setItems(current => current.map(item => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + change) } : item));
  }
  function removeItem(id: string) {
    setItems(current => current.filter(item => item.id !== id));
  }
  return <CartContext.Provider value={{ items, changeQuantity, removeItem }}>{children}</CartContext.Provider>;
}

export function useSampleCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error('useSampleCart requires SampleCartProvider');
  return cart;
}
