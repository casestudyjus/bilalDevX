import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

export function PaymentIcons() {
  return <View style={styles.icons}><Image source={require('../../../assets/images/shop/icons/pay-visa.png')} style={styles.payment} contentFit="contain" accessibilityLabel="Visa" /><Image source={require('../../../assets/images/shop/misc/payment-paypal.png')} style={styles.payment} contentFit="contain" accessibilityLabel="PayPal" /><Image source={require('../../../assets/images/shop/icons/pay-mastercard.png')} style={styles.payment} contentFit="contain" accessibilityLabel="Mastercard" /></View>;
}
const styles = StyleSheet.create({ icons: { flexDirection: 'row', gap: 8 }, payment: { width: 36, height: 24 } });
