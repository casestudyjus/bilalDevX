import { Image, type ImageSource } from 'expo-image';
import { Link } from 'expo-router';
import { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { HomeHeader } from '@/components/home/home-header';
import { useResponsiveWidth } from '@/hooks/use-responsive-width';

const sections = ['My order history', 'Transactions', 'Return and refunds', 'Settings', 'My Selling Items', 'Received orders'];
const items: { name: string; price: string; seller: string; image: ImageSource }[] = [
  { name: 'Product name goes here', price: 'USD 145', seller: 'Nike clothing', image: require('../../assets/images/shop/items/1.jpg') },
  { name: 'Another name goes here', price: 'USD 15', seller: 'ABC shop', image: require('../../assets/images/shop/items/2.jpg') },
  { name: 'The name of the product goes here', price: 'USD 145', seller: 'Wallmart', image: require('../../assets/images/shop/items/3.jpg') },
];

export default function DashboardScreen() {
  const width = useResponsiveWidth();
  const wide = Platform.OS !== 'web' && width >= 768;
  const [message, setMessage] = useState('');

  function unavailable(feature: string) {
    setMessage(`${feature} is not available yet.`);
  }

  return <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
    <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
      <HomeHeader />
      <View style={styles.section}><View style={styles.container}>
        <Text style={styles.sample}>Sample dashboard · order and account information are examples</Text>
        <Link href="/order_complete" prefetch style={styles.invoiceLink}>View sample invoice</Link>
        {!!message && <Text accessibilityRole="alert" style={styles.message}>{message}</Text>}
        <View nativeID="dashboard-layout" style={[styles.layout, wide && styles.layoutWide]}>
          <View nativeID="dashboard-sidebar" style={[styles.sidebar, wide && styles.sidebarWide]}>
            <View style={styles.menu}>{sections.map((section, index) => <Pressable key={section} accessibilityRole="button" accessibilityState={{ selected: index === 0 }} onPress={() => index === 0 ? setMessage('') : unavailable(section)} style={[styles.menuItem, index === 0 && styles.menuActive]}><Text style={[styles.menuText, index === 0 && styles.menuActiveText]}>{section}</Text></Pressable>)}</View>
            <Pressable accessibilityRole="button" onPress={() => unavailable('Log out')} style={styles.logout}><Text style={styles.menuText}>Log out</Text></Pressable>
          </View>
          <View nativeID="dashboard-order" style={[styles.order, wide && styles.orderWide]}>
            <View style={styles.orderHeader}><Text style={styles.orderId}>Order ID: 6123456789</Text><Text style={styles.text}>Order Date: 16 December 2018</Text></View>
            <View nativeID="dashboard-details" style={[styles.details, wide && styles.detailsWide]}>
              <View style={styles.delivery}><Text style={styles.mutedTitle}>Delivery to</Text><Text style={styles.text}>Michael Jackson{'\n'}Phone +1234567890  Email: myname@pixsellz.com{'\n'}Location: Home number, Building name, Street 123, Tashkent, UZB{'\n'}P.O. Box: 100123</Text></View>
              <View style={styles.payment}><Text style={styles.mutedTitle}>Payment</Text><Text style={styles.visa}>Visa  **** 4216</Text><Text style={styles.text}>Subtotal: $356{'\n'}Shipping fee: $56{'\n'}<Text style={styles.bold}>Total: $456</Text></Text></View>
            </View>
            {items.map(item => <View key={item.name} style={styles.item}>
              <View style={styles.product}><Image source={item.image} style={styles.image} contentFit="contain" accessibilityLabel={item.name} /><View style={styles.productInfo}><Text style={styles.text}>{item.name}</Text><Text style={styles.muted}>{item.price}</Text><Text style={styles.seller}>Seller: {item.seller}</Text></View></View>
              <View style={styles.actions}><Pressable accessibilityRole="button" accessibilityLabel={`Track order for ${item.name}`} onPress={() => unavailable('Order tracking')} style={styles.track}><Text style={styles.trackText}>Track order</Text></Pressable><Pressable accessibilityRole="button" accessibilityLabel={`Order details for ${item.name}`} onPress={() => unavailable('Order details')} style={styles.action}><Text style={styles.text}>Details</Text></Pressable></View>
            </View>)}
          </View>
        </View>
      </View></View>
      <View style={styles.footer}><View nativeID="signin-footer-content" style={[styles.container, styles.footerContent]}><Text style={styles.link}>Terms and conditions</Text><Text style={styles.text}>© Copyright 2019 All rights reserved</Text></View></View>
    </ScrollView>
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' }, scroll: { flexGrow: 1 }, section: { flex: 1, backgroundColor: '#f8f9fa', paddingHorizontal: 16, paddingVertical: 40 }, container: { width: '100%', maxWidth: 1140, alignSelf: 'center' }, sample: { color: '#6c757d', fontSize: 13, marginBottom: 12 }, invoiceLink: { color: '#3167eb', fontSize: 14, marginBottom: 12 }, message: { color: '#6c757d', marginBottom: 12 }, layout: { gap: 24 }, layoutWide: { flexDirection: 'row', alignItems: 'flex-start' }, sidebar: { gap: 16 }, sidebarWide: { flex: 1 }, orderWide: { flex: 3 }, menu: { borderWidth: 1, borderColor: '#e4e4e4', borderRadius: 4, overflow: 'hidden', backgroundColor: '#fff' }, menuItem: { paddingVertical: 12, paddingHorizontal: 16, borderBottomWidth: 1, borderColor: '#e4e4e4' }, menuActive: { backgroundColor: '#3167eb', borderColor: '#3167eb' }, menuText: { color: '#212529', fontSize: 15 }, menuActiveText: { color: '#fff' }, logout: { backgroundColor: '#e9ecef', borderRadius: 4, padding: 11, alignItems: 'center' },
  order: { borderWidth: 1, borderColor: '#e4e4e4', borderRadius: 4, backgroundColor: '#fff', overflow: 'hidden' }, orderHeader: { backgroundColor: '#f8f9fa', padding: 16, flexDirection: 'row', flexWrap: 'wrap', gap: 12, borderBottomWidth: 1, borderColor: '#e4e4e4' }, orderId: { fontSize: 15, fontWeight: '700', color: '#212529' }, details: { padding: 20, gap: 20 }, detailsWide: { flexDirection: 'row' }, delivery: { flex: 2, gap: 8 }, payment: { flex: 1, gap: 8 }, mutedTitle: { color: '#6c757d', fontWeight: '600', fontSize: 15 }, text: { color: '#212529', fontSize: 15, lineHeight: 22 }, muted: { color: '#6c757d', fontSize: 14 }, visa: { color: '#00a65a', fontSize: 15 }, bold: { fontWeight: '700' },
  item: { padding: 16, gap: 12, borderTopWidth: 1, borderColor: '#e4e4e4' }, product: { flexDirection: 'row', alignItems: 'center', gap: 12 }, image: { width: 48, height: 48, borderWidth: 1, borderColor: '#e4e4e4' }, productInfo: { flex: 1 }, seller: { color: '#212529', fontSize: 14, marginTop: 4 }, actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 }, track: { borderWidth: 1, borderColor: '#3167eb', borderRadius: 4, paddingVertical: 7, paddingHorizontal: 12 }, trackText: { color: '#3167eb', fontSize: 15 }, action: { backgroundColor: '#f8f9fa', borderRadius: 4, paddingVertical: 7, paddingHorizontal: 12 }, footer: { borderTopWidth: 1, borderColor: '#dee2e6', paddingHorizontal: 16, paddingVertical: 40 }, footerContent: { gap: 12 }, link: { color: '#3167eb', fontSize: 16 },
});
