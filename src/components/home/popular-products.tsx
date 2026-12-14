import { Image, type ImageSource } from 'expo-image';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useResponsiveWidth } from '@/hooks/use-responsive-width';
type Product = { id: string; name: string; price: string; image: ImageSource };
const products: Product[] = [
  { id: '1', name: 'Just another product name', price: '$179.00', image: require('../../../assets/images/shop/items/1.jpg') },
  { id: '2', name: 'Some item name here', price: '$280.00', image: require('../../../assets/images/shop/items/2.jpg') },
  { id: '3', name: 'Great product name here', price: '$56.00', image: require('../../../assets/images/shop/items/3.jpg') },
  { id: '4', name: 'Just another product name', price: '$179.00', image: require('../../../assets/images/shop/items/4.jpg') },
  { id: '5', name: 'Just another product name', price: '$179.00', image: require('../../../assets/images/shop/items/5.jpg') },
  { id: '6', name: 'Some item name here', price: '$280.00', image: require('../../../assets/images/shop/items/6.jpg') },
  { id: '7', name: 'Great product name here', price: '$56.00', image: require('../../../assets/images/shop/items/7.jpg') },
  { id: '9', name: 'Just another product name', price: '$179.00', image: require('../../../assets/images/shop/items/9.jpg') },
];
function ProductCard({ product, width }: { product: Product; width: `${number}%` }) {
  return <View nativeID={`home-product-${product.id}`} style={[styles.cell, { width }]}><View style={styles.card}><Link href="/product-detail" prefetch asChild><Pressable accessibilityRole="link" accessibilityLabel={`View sample product details for ${product.name}`}><Image source={product.image} accessibilityLabel={product.name} contentFit="contain" style={styles.image} /><View style={styles.info}><Text style={styles.name}>{product.name}</Text><Text style={styles.price}>{product.price}</Text></View></Pressable></Link></View></View>;
}
export function PopularProducts() {
  const width = useResponsiveWidth();
  return <View style={styles.section}><View style={styles.heading}><Text style={styles.title}>Popular products</Text><Link href="/store" prefetch style={styles.seeAll}>See all</Link></View><View style={styles.grid}>{products.map(product => <ProductCard key={product.id} product={product} width={width >= 768 ? '25%' : '50%'} />)}</View></View>;
}
const styles = StyleSheet.create({
  section: { paddingVertical: 24 }, heading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }, title: { fontSize: 22, fontWeight: '600', color: '#212529', flexShrink: 1 }, seeAll: { color: '#3167eb', borderColor: '#3167eb', borderWidth: 1, borderRadius: 5, paddingHorizontal: 12, paddingVertical: 8, overflow: 'hidden' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -6 }, cell: { paddingHorizontal: 6, paddingBottom: 20 }, card: { borderWidth: 1, borderColor: '#e4e4e4', borderRadius: 5, overflow: 'hidden', backgroundColor: '#fff', flex: 1 }, image: { width: '100%', height: 220, backgroundColor: '#fff' }, info: { paddingVertical: 18, paddingHorizontal: 20, gap: 5 }, name: { color: '#212529', fontSize: 14 }, price: { color: '#212529', fontWeight: '700', fontSize: 15 },
});
