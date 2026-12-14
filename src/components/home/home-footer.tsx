import { StyleSheet, Text, View } from 'react-native';
import { useResponsiveWidth } from '@/hooks/use-responsive-width';
import { PaymentIcons } from './payment-icons';
export function HomeFooter() {
  const wide = useResponsiveWidth() >= 768;
  return <View style={styles.footer}><View nativeID="home-footer-content" style={[styles.content, wide && styles.contentWide]}><Text style={styles.muted}>© 2025 bilalDevX</Text><Text nativeID="home-footer-contact" style={[styles.text, wide && styles.contactWide]}>info@bilalDevX.com   +92303-2423719   Street name 123, Bahawalpur</Text><PaymentIcons /></View></View>;
}
const styles = StyleSheet.create({ footer: { borderTopWidth: 1, borderColor: '#e4e4e4' }, content: { width: '100%', maxWidth: 1140, alignSelf: 'center', paddingHorizontal: 16, paddingVertical: 20, gap: 8 }, contentWide: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, contactWide: { flex: 1, textAlign: 'center' }, muted: { color: '#6c757d', fontSize: 13 }, text: { color: '#343a40', fontSize: 13 } });
