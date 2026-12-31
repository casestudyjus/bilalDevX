import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { HomeHeader } from '@/components/home/home-header';
import { PaymentIcons } from '@/components/home/payment-icons';
import { useResponsiveWidth } from '@/hooks/use-responsive-width';
import { useSampleCart } from '@/contexts/sample-cart';

const money = (amount: number) => `$${amount.toFixed(2)}`;

export default function CartScreen() {
  const { items, authReady, signedIn, cartStatus, cartError, retryCart, saving, changeQuantity, removeItem } = useSampleCart();
  const [actionError, setActionError] = useState('');
  const width = useResponsiveWidth();
  const wideNative = Platform.OS !== 'web' && width >= 992;
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const quantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const hasUnavailable = items.some(item => !item.available);

  async function updateCart(action: () => Promise<void>) {
    setActionError('');
    try {
      await action();
    } catch (error) {
      console.error('Không cập nhật được giỏ hàng:', error);
      setActionError('Could not update your cart. Check your connection and Firestore permissions.');
    }
  }

  return <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.scroll}>
      <HomeHeader cartCount={quantity} />
      <View style={styles.section}>
        <View style={styles.container}>
          {!!actionError && <Text accessibilityRole="alert" style={styles.demo}>{actionError}</Text>}
          <View nativeID="cart-layout" style={[styles.layout, wideNative && styles.layoutWide]}>
            <View nativeID="cart-items" style={[styles.items, wideNative && styles.itemsWide]}>
              <View style={styles.tableHeader}><Text style={styles.heading}>PRODUCT</Text><Text style={styles.heading}>QUANTITY / PRICE</Text></View>
              {!authReady ? <Text style={styles.empty}>Checking your sign-in status...</Text> : !signedIn ? <View style={styles.empty}><Text>Please sign in to use your cart.</Text><Link href="/signin" style={styles.continue}>Sign in</Link></View> : cartStatus === 'loading' ? <Text style={styles.empty}>Loading your cart...</Text> : cartStatus === 'error' ? <View style={styles.empty}><Text accessibilityRole="alert">{cartError}</Text><Pressable accessibilityRole="button" onPress={retryCart}><Text style={styles.continue}>Try again</Text></Pressable></View> : items.length === 0 ? <Text style={styles.empty}>Your cart is empty.</Text> : items.map(item => <View key={item.id} style={styles.item}>
                <View style={styles.product}>{item.available && <Image source={{ uri: item.thumbnail }} style={styles.image} contentFit="contain" accessibilityLabel={item.title} />}<View style={styles.productInfo}><Text style={styles.name}>{item.title}</Text><Text style={styles.details}>Product ID: {item.id}</Text>{!item.available && <Text style={styles.details}>Please remove this product from your cart.</Text>}</View></View>
                <View style={styles.itemActions}>
                  <View style={styles.spinner}><Pressable accessibilityRole="button" accessibilityLabel={`Decrease ${item.title} quantity`} accessibilityState={{ disabled: saving || item.quantity <= 1 }} disabled={saving || item.quantity <= 1} onPress={() => updateCart(() => changeQuantity(item.id, -1))} style={styles.step}><Text style={styles.stepText}>−</Text></Pressable><Text accessibilityLabel={`Quantity ${item.quantity}`} style={styles.quantity}>{item.quantity}</Text><Pressable accessibilityRole="button" accessibilityLabel={`Increase ${item.title} quantity`} accessibilityState={{ disabled: saving }} disabled={saving} onPress={() => updateCart(() => changeQuantity(item.id, 1))} style={styles.step}><Text style={styles.stepText}>+</Text></Pressable></View>
                  <View style={styles.prices}>{item.available ? <><Text style={styles.name}>{money(item.price * item.quantity)}</Text><Text style={styles.details}>{money(item.price)} each</Text></> : <Text style={styles.details}>Price unavailable</Text>}</View>
                  <Pressable accessibilityRole="button" accessibilityLabel={`Remove ${item.title}`} accessibilityState={{ disabled: saving }} disabled={saving} onPress={() => updateCart(() => removeItem(item.id))} style={styles.remove}><Text style={styles.removeText}>Remove</Text></Pressable>
                </View>
              </View>)}
            </View>
            <View nativeID="cart-summary" style={[styles.summary, wideNative && styles.summaryWide]}>
              <View style={styles.summaryRow}><Text style={styles.name}>Total price:</Text><Text style={styles.name}>{money(subtotal)}</Text></View>
              <View style={styles.summaryRow}><Text style={styles.name}>Tax:</Text><Text style={styles.details}>Not calculated</Text></View>
              <View style={styles.summaryRow}><Text style={styles.total}>Total:</Text><Text style={styles.total}>{money(subtotal)}</Text></View>
              <View style={styles.payment}><PaymentIcons /></View>
              {cartStatus === 'ready' && items.length > 0 && !hasUnavailable ? saving ? <Text style={[styles.checkout, styles.checkoutText, styles.checkoutLink]}>Saving cart...</Text> : <Link href="/place-order" style={[styles.checkout, styles.checkoutText, styles.checkoutLink]}>Checkout</Link> : <Text style={styles.message}>{cartStatus === 'loading' ? 'Loading cart...' : cartStatus === 'error' ? 'Cart unavailable.' : hasUnavailable ? 'Remove unavailable products before checkout.' : 'Add an item before checkout.'}</Text>}
              <Link href="/store" style={styles.continue}>Continue Shopping</Link>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f8f9fa' }, scroll: { flexGrow: 1 }, section: { flex: 1, backgroundColor: '#f8f9fa', paddingVertical: 40, paddingHorizontal: 16 }, container: { width: '100%', maxWidth: 1140, alignSelf: 'center' }, demo: { color: '#6c757d', fontSize: 13, marginBottom: 12 },
  layout: { gap: 20 }, layoutWide: { flexDirection: 'row', alignItems: 'flex-start' }, items: { flex: 1, backgroundColor: '#fff', borderWidth: 1, borderColor: '#e4e4e4', borderRadius: 4, overflow: 'hidden' }, itemsWide: { flex: 3 }, summaryWide: { flex: 1 }, tableHeader: { backgroundColor: '#f8f9fa', flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 }, heading: { color: '#6c757d', fontSize: 12 }, empty: { color: '#6c757d', padding: 20 },
  item: { padding: 16, borderTopWidth: 1, borderColor: '#e4e4e4', gap: 14 }, product: { flexDirection: 'row', alignItems: 'center', gap: 12 }, productInfo: { flex: 1, gap: 4 }, image: { width: 80, height: 80, backgroundColor: '#fff' }, name: { color: '#212529', fontSize: 15 }, details: { color: '#6c757d', fontSize: 13, lineHeight: 19 }, itemActions: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, alignItems: 'center' }, spinner: { flexDirection: 'row', borderWidth: 1, borderColor: '#dee2e6', borderRadius: 4, overflow: 'hidden', height: 36 }, step: { width: 34, alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8f9fa' }, stepText: { color: '#212529', fontSize: 20 }, quantity: { minWidth: 34, textAlign: 'center', textAlignVertical: 'center', paddingVertical: 8, color: '#212529' }, prices: { flex: 1, minWidth: 100 }, remove: { borderRadius: 4, backgroundColor: '#fa3434', paddingVertical: 8, paddingHorizontal: 12 }, removeText: { color: '#fff', fontSize: 14 },
  summary: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#e4e4e4', borderRadius: 4, padding: 20, gap: 14 }, summaryRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 }, total: { color: '#212529', fontSize: 16, fontWeight: '700' }, payment: { borderTopWidth: 1, borderColor: '#e4e4e4', paddingTop: 18, alignItems: 'center' }, checkout: { backgroundColor: '#3167eb', borderRadius: 4, padding: 11, alignItems: 'center' }, checkoutText: { color: '#fff', fontSize: 15 }, checkoutLink: { textAlign: 'center', overflow: 'hidden' }, continue: { textAlign: 'center', color: '#212529', backgroundColor: '#f8f9fa', padding: 11, borderRadius: 4, overflow: 'hidden', fontSize: 15 }, message: { color: '#6c757d', fontSize: 13 },
});
