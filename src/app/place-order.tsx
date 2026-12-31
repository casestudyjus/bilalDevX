import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { HomeHeader } from '@/components/home/home-header';
import { PaymentIcons } from '@/components/home/payment-icons';
import { useSampleCart } from '@/contexts/sample-cart';
import { useResponsiveWidth } from '@/hooks/use-responsive-width';

const countries = ['India', 'United States', 'France', 'Italy'];
const money = (amount: number) => `$${amount.toFixed(2)}`;

export default function PlaceOrderScreen() {
  const { items, authReady, signedIn, cartStatus } = useSampleCart();
  const width = useResponsiveWidth();
  const wide = Platform.OS !== 'web' && width >= 768;
  const [form, setForm] = useState({ firstName: '', lastName: '', phone: '+998', email: '', state: '', street: '', building: '', house: '', postalCode: '', zip: '' });
  const [country, setCountry] = useState('India');
  const [countryOpen, setCountryOpen] = useState(false);
  const [payment, setPayment] = useState<'PayPal' | 'Credit Card'>('PayPal');
  const [message, setMessage] = useState('');
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  function field(label: string, key: keyof typeof form, placeholder = 'Type here') {
    return <View key={key} style={styles.field}><Text style={styles.label}>{label}</Text><TextInput accessibilityLabel={label} value={form[key]} onChangeText={value => setForm(current => ({ ...current, [key]: value }))} placeholder={placeholder} placeholderTextColor="#6c757d" keyboardType={key === 'email' ? 'email-address' : key === 'phone' ? 'phone-pad' : 'default'} autoCapitalize={key === 'email' ? 'none' : 'sentences'} style={styles.input} /></View>;
  }

  function placeOrder() {
    if (!authReady || (signedIn && cartStatus === 'loading')) setMessage('Please wait for your cart to load.');
    else if (!signedIn) setMessage('Please sign in to use your cart.');
    else if (cartStatus === 'error') setMessage('Could not load your cart. Please return to the cart and try again.');
    else if (!items.length) setMessage('Your cart is empty.');
    else if (items.some(item => !item.available)) setMessage('Remove unavailable products from your cart before checkout.');
    else if (!form.firstName.trim() || !form.lastName.trim() || !form.phone.trim() || !form.email.trim() || !form.state.trim() || !form.street.trim()) setMessage('Please complete your contact information and required delivery fields.');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) setMessage('Please enter a valid email address.');
    else setMessage('This is a sample checkout. No order was placed and no payment was made.');
  }

  return <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
    <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
      <HomeHeader cartCount={count} />
      <View style={styles.section}><View style={styles.container}>
        <Text style={styles.note}>Sample checkout · no order or payment will be submitted</Text>
        <View nativeID="checkout-layout" style={[styles.layout, wide && styles.layoutWide]}>
          <View nativeID="checkout-main" style={[styles.main, wide && styles.mainWide]}>
            <View style={styles.card}><Text style={styles.title}>Review cart</Text>{!authReady || (signedIn && cartStatus === 'loading') ? <Text style={styles.muted}>Loading your cart...</Text> : !signedIn ? <Text style={styles.muted}>Please sign in to use your cart.</Text> : cartStatus === 'error' ? <Text style={styles.muted}>Could not load your cart.</Text> : items.length ? <View style={styles.products}>{items.map(item => <View key={item.id} style={styles.product}>{item.available && <Image source={{ uri: item.thumbnail }} style={styles.image} contentFit="contain" accessibilityLabel={item.title} />}<View style={styles.productText}><Text style={styles.text}>{item.title}</Text><Text style={styles.muted}>{item.available ? `${item.quantity} × ${money(item.price)} = ${money(item.quantity * item.price)}` : 'Remove this product from your cart.'}</Text></View></View>)}</View> : <Text style={styles.muted}>Your cart is empty.</Text>}<Link href="/cart" style={styles.link}>Edit cart</Link></View>
            <View style={styles.card}><Text style={styles.title}>Contact info</Text><View style={styles.fields}>{field('First name', 'firstName')}{field('Last name', 'lastName')}{field('Phone', 'phone')}{field('Email', 'email', 'example@gmail.com')}</View></View>
            <View style={styles.card}><Text style={styles.title}>Delivery info</Text><View style={styles.fields}>
              <View style={styles.field}><Text style={styles.label}>Country*</Text><Pressable accessibilityRole="button" accessibilityLabel={`Country: ${country}`} accessibilityState={{ expanded: countryOpen }} onPress={() => setCountryOpen(value => !value)} style={styles.select}><Text style={styles.text}>{country}</Text><Text style={styles.text}>▾</Text></Pressable>{countryOpen && <View style={styles.countryOptions}>{countries.map(option => <Pressable key={option} accessibilityRole="button" accessibilityState={{ selected: country === option }} onPress={() => { setCountry(option); setCountryOpen(false); }} style={styles.countryOption}><Text style={styles.text}>{option}</Text></Pressable>)}</View>}</View>
              {field('State*', 'state')}{field('Street*', 'street')}{field('Building', 'building', '')}{field('House', 'house')}{field('Postal code', 'postalCode', '')}{field('Zip', 'zip', '')}
            </View></View>
            <View style={styles.paymentCard}>{(['PayPal', 'Credit Card'] as const).map(option => <View key={option}><Pressable accessibilityRole="radio" accessibilityState={{ checked: payment === option }} onPress={() => setPayment(option)} style={styles.paymentHeader}><View style={[styles.radio, payment === option && styles.radioSelected]}>{payment === option && <View style={styles.radioDot} />}</View><Text style={styles.paymentTitle}>{option}</Text></Pressable>{payment === option && <Text style={styles.paymentDescription}>{option === 'PayPal' ? 'PayPal is not connected in this sample checkout.' : 'Card payment is not connected. Please do not enter payment details.'}</Text>}</View>)}</View>
          </View>
          <View nativeID="checkout-summary" style={[styles.summary, wide && styles.summaryWide]}>
            <View style={styles.summaryRow}><Text style={styles.text}>Total price:</Text><Text style={styles.text}>{money(total)}</Text></View><View style={styles.summaryRow}><Text style={styles.text}>Tax:</Text><Text style={styles.muted}>Not calculated</Text></View><View style={styles.summaryRow}><Text style={styles.total}>Total:</Text><Text style={styles.total}>{money(total)}</Text></View>
            <View style={styles.paymentIcons}><PaymentIcons /></View><Pressable accessibilityRole="button" onPress={placeOrder} style={styles.button}><Text style={styles.buttonText}>Place Order</Text></Pressable>{!!message && <Text accessibilityRole="alert" style={styles.message}>{message}</Text>}<Link href="/order_complete" style={styles.link}>View sample invoice</Link>
          </View>
        </View>
      </View></View>
    </ScrollView>
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f8f9fa' }, scroll: { flexGrow: 1 }, section: { flex: 1, padding: 16, paddingVertical: 40, backgroundColor: '#f8f9fa' }, container: { width: '100%', maxWidth: 1140, alignSelf: 'center' }, note: { color: '#6c757d', fontSize: 13, marginBottom: 12 }, layout: { gap: 20 }, layoutWide: { flexDirection: 'row', alignItems: 'flex-start' }, main: { gap: 20 }, mainWide: { flex: 2 }, summaryWide: { flex: 1 },
  card: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#e4e4e4', borderRadius: 4, padding: 20, gap: 16 }, title: { color: '#212529', fontSize: 24, fontWeight: '500' }, products: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 }, product: { flexGrow: 1, flexBasis: 230, flexDirection: 'row', gap: 12, alignItems: 'center' }, productText: { flex: 1, gap: 4 }, image: { width: 80, height: 80, borderWidth: 1, borderColor: '#e4e4e4' }, text: { color: '#212529', fontSize: 15 }, muted: { color: '#6c757d', fontSize: 13 }, link: { color: '#3167eb', fontSize: 15 },
  fields: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 }, field: { flexGrow: 1, flexBasis: 210, gap: 6 }, label: { color: '#212529', fontSize: 15 }, input: { minHeight: 38, borderWidth: 1, borderColor: '#ced4da', borderRadius: 4, paddingHorizontal: 12, color: '#212529', fontSize: 15 }, select: { minHeight: 38, borderWidth: 1, borderColor: '#ced4da', borderRadius: 4, paddingHorizontal: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, countryOptions: { borderWidth: 1, borderColor: '#ced4da', borderRadius: 4 }, countryOption: { padding: 10 },
  paymentCard: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#e4e4e4', borderRadius: 4, overflow: 'hidden' }, paymentHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#f8f9fa', padding: 16, borderBottomWidth: 1, borderColor: '#e4e4e4' }, radio: { width: 16, height: 16, borderWidth: 1, borderColor: '#adb5bd', borderRadius: 8, alignItems: 'center', justifyContent: 'center' }, radioSelected: { borderColor: '#3167eb', backgroundColor: '#3167eb' }, radioDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#fff' }, paymentTitle: { color: '#212529', fontSize: 15, fontWeight: '600' }, paymentDescription: { padding: 20, textAlign: 'center', color: '#6c757d', fontSize: 14 },
  summary: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#e4e4e4', borderRadius: 4, padding: 20, gap: 14 }, summaryRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 }, total: { color: '#212529', fontSize: 16, fontWeight: '700' }, paymentIcons: { borderTopWidth: 1, borderColor: '#e4e4e4', paddingTop: 18, alignItems: 'center' }, button: { backgroundColor: '#3167eb', borderRadius: 4, padding: 11, alignItems: 'center' }, buttonText: { color: '#fff', fontSize: 15 }, message: { color: '#6c757d', fontSize: 14 },
});
