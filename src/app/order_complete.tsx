import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const items = [
  { description: '1024MB Cloud 2.0 Server - elisium.dynamic.com (12/04/2014 - 01/03/2015)', quantity: '1', total: '$25.00 USD' },
  { description: 'Logo design', quantity: '1', total: '$200.00 USD' },
  { description: 'Backup - 1024MB Cloud 2.0 Server - elisium.dynamic.com', quantity: '12', total: '$12.00 USD' },
];

export default function OrderCompleteScreen() {
  return <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.confirmation}>
        <Text style={styles.sample}>SAMPLE INVOICE · NO PAYMENT WAS MADE</Text>
        <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={styles.checkCircle}><Text style={styles.check}>✓</Text></View>
        <Text style={styles.title}>Payment Successful</Text>
        <Link href="/store" style={styles.shop}>Shop more</Link>
      </View>
      <View style={styles.invoice}>
        <View nativeID="invoice-header" style={styles.invoiceHeader}>
          <Link href="/" style={styles.brand}>bilal<Text style={styles.brandAccent}>DevX</Text></Link>
          <View style={styles.address}><Text style={styles.bold}>Invoiced To</Text><Text style={styles.text}>Jakob Smith{'\n'}Roupark 37{'\n'}New York, NY, 2014{'\n'}USA</Text></View>
        </View>
        <View style={styles.details}><Text style={styles.text}><Text style={styles.bold}>Order</Text> #</Text><Text style={styles.text}><Text style={styles.bold}>Transaction</Text> #</Text><Text style={styles.text}><Text style={styles.bold}>Order Date:</Text> Monday, October 10th, 2015</Text><Text style={styles.text}><Text style={styles.bold}>Status:</Text> PAID (sample)</Text></View>
        <View style={styles.table}>
          <View style={[styles.row, styles.tableHeader]}><Text style={[styles.description, styles.bold]}>Description</Text><Text style={[styles.qty, styles.bold]}>Qty</Text><Text style={[styles.amount, styles.bold]}>Total</Text></View>
          {items.map(item => <View key={item.description} style={styles.row}><Text style={styles.description}>{item.description}</Text><Text style={styles.qty}>{item.quantity}</Text><Text style={styles.amount}>{item.total}</Text></View>)}
          <View style={styles.totalRow}><Text style={styles.bold}>Sub Total:</Text><Text style={styles.totalValue}>$237.00 USD</Text></View>
          <View style={styles.totalRow}><Text style={styles.bold}>Tax:</Text><Text style={styles.totalValue}>$47.40 USD</Text></View>
          <View style={styles.totalRow}><Text style={styles.bold}>Grand Total:</Text><Text style={styles.totalValue}>$284.40 USD</Text></View>
        </View>
        <Text style={styles.thanks}>Thank you for shopping with us!</Text>
      </View>
    </ScrollView>
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' }, content: { alignItems: 'center', paddingHorizontal: 16, paddingBottom: 50 }, confirmation: { width: '100%', alignItems: 'center', paddingTop: 50, gap: 16 }, sample: { color: '#6c757d', fontSize: 12, fontWeight: '600', textAlign: 'center' }, checkCircle: { width: 72, height: 72, borderRadius: 36, backgroundColor: '#28a745', alignItems: 'center', justifyContent: 'center' }, check: { color: '#fff', fontSize: 48, lineHeight: 56, fontWeight: '700' }, title: { color: '#212529', fontSize: 28, fontWeight: '600', textAlign: 'center' }, shop: { color: '#fff', backgroundColor: '#28a745', borderRadius: 4, paddingVertical: 10, paddingHorizontal: 16, overflow: 'hidden', fontSize: 16 },
  invoice: { width: '100%', maxWidth: 720, backgroundColor: '#f1f1f1', marginTop: 50, padding: 24, gap: 24 }, invoiceHeader: { gap: 20 }, brand: { fontSize: 30, color: '#212529' }, brandAccent: { color: 'blue', fontWeight: 'bold' }, address: { gap: 4 }, details: { gap: 4 }, text: { color: '#212529', fontSize: 14, lineHeight: 21 }, bold: { color: '#212529', fontWeight: '700', fontSize: 14 }, table: { borderTopWidth: 1, borderLeftWidth: 1, borderColor: '#ced4da' }, row: { flexDirection: 'row', borderBottomWidth: 1, borderColor: '#ced4da' }, tableHeader: { backgroundColor: '#e9ecef' }, description: { flex: 1, color: '#212529', fontSize: 13, padding: 8, borderRightWidth: 1, borderColor: '#ced4da' }, qty: { width: 42, textAlign: 'center', color: '#212529', fontSize: 13, paddingVertical: 8, borderRightWidth: 1, borderColor: '#ced4da' }, amount: { width: 90, textAlign: 'center', color: '#212529', fontSize: 13, paddingVertical: 8, paddingHorizontal: 4, borderRightWidth: 1, borderColor: '#ced4da' }, totalRow: { flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', borderBottomWidth: 1, borderRightWidth: 1, borderColor: '#ced4da', minHeight: 38 }, totalValue: { width: 90, textAlign: 'center', color: '#212529', fontSize: 13, fontWeight: '700', paddingHorizontal: 4 }, thanks: { textAlign: 'center', fontSize: 15, color: '#212529' },
});
