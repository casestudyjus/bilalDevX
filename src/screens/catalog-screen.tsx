import { Image, type ImageSource } from 'expo-image';
import { Link } from 'expo-router';
import { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { HomeHeader } from '@/components/home/home-header';
import { useResponsiveWidth } from '@/hooks/use-responsive-width';

const products: { id: string; name: string; price: number; image: ImageSource }[] = [
  { id: '1', name: 'Great item name goes here', price: 1280, image: require('../../assets/images/shop/items/1.jpg') },
  { id: '2', name: 'Product name goes here just for demo item', price: 1280, image: require('../../assets/images/shop/items/2.jpg') },
  { id: '3', name: 'Product name goes here just for demo item', price: 1280, image: require('../../assets/images/shop/items/3.jpg') },
  { id: '4', name: 'Product name goes here just for demo item', price: 1280, image: require('../../assets/images/shop/items/4.jpg') },
  { id: '5', name: 'Product name goes here just for demo item', price: 1280, image: require('../../assets/images/shop/items/5.jpg') },
  { id: '6', name: 'Product name goes here just for demo item', price: 1280, image: require('../../assets/images/shop/items/6.jpg') },
  { id: '7', name: 'Product name goes here just for demo item', price: 1280, image: require('../../assets/images/shop/items/7.jpg') },
  { id: '8', name: 'Product name goes here just for demo item', price: 1280, image: require('../../assets/images/shop/items/1.jpg') },
];
const categories = ['People', 'Watches', 'Cinema', 'Clothes', 'Home items', 'Animals'];

export function CatalogScreen({ query }: { query?: string }) {
  const width = useResponsiveWidth();
  const wide = Platform.OS !== 'web' && width >= 768;
  const [min, setMin] = useState('');
  const [max, setMax] = useState('');
  const [range, setRange] = useState<{ min: number; max: number }>({ min: 0, max: Infinity });
  const [message, setMessage] = useState('');
  const [collapsed, setCollapsed] = useState<string[]>([]);
  const normalizedQuery = (query ?? '').trim().toLowerCase();
  const visible = products.filter(product => product.name.toLowerCase().includes(normalizedQuery) && product.price >= range.min && product.price <= range.max);

  function applyRange() {
    const minimum = min.trim() ? Number(min) : 0;
    const maximum = max.trim() ? Number(max) : Infinity;
    if (!Number.isFinite(minimum) || (max.trim() !== '' && !Number.isFinite(maximum)) || minimum < 0 || maximum < minimum) {
      setMessage('Enter a valid price range.');
      return;
    }
    setRange({ min: minimum, max: maximum });
    setMessage('');
  }

  function toggle(section: string) {
    setCollapsed(current => current.includes(section) ? current.filter(item => item !== section) : [...current, section]);
  }

  return <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
    <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
      <HomeHeader />
      <View style={styles.pageTitle}><View style={styles.container}><Text style={styles.title}>{query === undefined ? 'Our Store' : 'Search Result'}</Text>{query !== undefined && <Text style={styles.query}>{normalizedQuery ? `Results for “${query.trim()}”` : 'Showing all sample products'}</Text>}</View></View>
      <View style={styles.section}><View nativeID="store-layout" style={[styles.container, styles.layout, wide && styles.layoutWide]}>
        <View nativeID="store-filters" style={[styles.filters, wide && styles.filtersWide]}>
          <Pressable accessibilityRole="button" accessibilityState={{ expanded: !collapsed.includes('categories') }} onPress={() => toggle('categories')} style={styles.filterHeader}><Text style={styles.filterTitle}>Categories</Text><Text style={styles.muted}>⌄</Text></Pressable>
          {!collapsed.includes('categories') && <View style={styles.filterBody}>{categories.map(category => <Text key={category} style={styles.category}>{category}</Text>)}<Text style={styles.note}>Sample categories</Text></View>}
          <Pressable accessibilityRole="button" accessibilityState={{ expanded: !collapsed.includes('sizes') }} onPress={() => toggle('sizes')} style={styles.filterHeader}><Text style={styles.filterTitle}>Sizes</Text><Text style={styles.muted}>⌄</Text></Pressable>
          {!collapsed.includes('sizes') && <View style={styles.filterBody}><View style={styles.sizes}>{['XS', 'SM', 'LG', 'XXL'].map(size => <Text key={size} style={styles.size}>{size}</Text>)}</View><Text style={styles.note}>Sample sizes</Text></View>}
          <Pressable accessibilityRole="button" accessibilityState={{ expanded: !collapsed.includes('price') }} onPress={() => toggle('price')} style={styles.filterHeader}><Text style={styles.filterTitle}>Price range</Text><Text style={styles.muted}>⌄</Text></Pressable>
          {!collapsed.includes('price') && <View style={styles.filterBody}><View style={styles.range}><View style={styles.rangeField}><Text style={styles.label}>Min</Text><TextInput accessibilityLabel="Minimum price" keyboardType="decimal-pad" value={min} onChangeText={setMin} placeholder="$0" style={styles.input} /></View><View style={styles.rangeField}><Text style={styles.label}>Max</Text><TextInput accessibilityLabel="Maximum price" keyboardType="decimal-pad" value={max} onChangeText={setMax} placeholder="Any" style={styles.input} /></View></View><Pressable accessibilityRole="button" onPress={applyRange} style={styles.button}><Text style={styles.buttonText}>Apply</Text></Pressable></View>}
        </View>
        <View nativeID="store-results" style={[styles.results, wide && styles.resultsWide]}>
          <Text style={styles.resultCount}>{visible.length} {visible.length === 1 ? 'item' : 'items'} found</Text>
          {!!message && <Text accessibilityRole="alert" style={styles.message}>{message}</Text>}
          <View style={styles.grid}>{visible.map(product => <View nativeID={`store-product-${product.id}`} key={product.id} style={[styles.cell, wide && styles.cellWide]}><View style={styles.card}>
            <Link href="/product-detail" prefetch asChild><Pressable accessibilityRole="link" accessibilityLabel={`View sample product details for ${product.name}`}><Image source={product.image} accessibilityLabel={product.name} contentFit="contain" style={styles.image} /></Pressable></Link>
            <View style={styles.info}><Link href="/product-detail" prefetch style={styles.productName}>{product.name}</Link><View style={styles.prices}><Text style={styles.price}>${product.price}</Text>{product.id === '1' && <Text style={styles.oldPrice}>$1980</Text>}</View><Pressable accessibilityRole="button" onPress={() => setMessage('Adding products to the cart is not available yet.')} style={styles.button}><Text style={styles.buttonText}>Add to cart</Text></Pressable></View>
          </View></View>)}</View>
          {visible.length === 0 && <Text style={styles.muted}>No products match your search and price range.</Text>}
        </View>
      </View></View>
      <View style={styles.footer}><View nativeID="signin-footer-content" style={[styles.container, styles.footerContent]}><Text style={styles.link}>Terms and conditions</Text><Text style={styles.text}>© Copyright 2019 All rights reserved</Text></View></View>
    </ScrollView>
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' }, scroll: { flexGrow: 1 }, container: { width: '100%', maxWidth: 1140, alignSelf: 'center' }, pageTitle: { backgroundColor: '#f8f9fa', paddingHorizontal: 16, paddingVertical: 30 }, title: { color: '#212529', fontSize: 28, fontWeight: '600' }, query: { color: '#6c757d', fontSize: 14, marginTop: 8 }, section: { flex: 1, paddingHorizontal: 16, paddingVertical: 40 }, layout: { gap: 24 }, layoutWide: { flexDirection: 'row', alignItems: 'flex-start' }, filters: { borderWidth: 1, borderColor: '#e4e4e4', borderRadius: 4, backgroundColor: '#fff', overflow: 'hidden' }, filtersWide: { flex: 1 }, results: { minWidth: 0 }, resultsWide: { flex: 3 },
  filterHeader: { padding: 16, borderBottomWidth: 1, borderColor: '#e4e4e4', backgroundColor: '#f8f9fa', flexDirection: 'row', justifyContent: 'space-between' }, filterTitle: { color: '#212529', fontSize: 16, fontWeight: '600' }, filterBody: { padding: 16, gap: 9 }, category: { color: '#343a40', fontSize: 15 }, note: { color: '#6c757d', fontSize: 12, marginTop: 4 }, sizes: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 }, size: { color: '#343a40', backgroundColor: '#f8f9fa', paddingVertical: 8, paddingHorizontal: 10, borderRadius: 4 }, range: { flexDirection: 'row', gap: 8 }, rangeField: { flex: 1 }, label: { color: '#212529', marginBottom: 6 }, input: { height: 38, borderWidth: 1, borderColor: '#ced4da', borderRadius: 4, paddingHorizontal: 8, color: '#212529' },
  resultCount: { color: '#212529', fontSize: 16, paddingBottom: 16, borderBottomWidth: 1, borderColor: '#e4e4e4', marginBottom: 20 }, message: { color: '#b52b2b', marginBottom: 12 }, grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -6 }, cell: { width: '50%', paddingHorizontal: 6, paddingBottom: 16 }, cellWide: { width: '33.333%' }, card: { flex: 1, borderWidth: 1, borderColor: '#e4e4e4', borderRadius: 4, overflow: 'hidden', backgroundColor: '#fff' }, image: { width: '100%', height: 200 }, info: { padding: 14, gap: 12, flex: 1 }, productName: { color: '#212529', fontSize: 15, minHeight: 42 }, prices: { flexDirection: 'row', gap: 8 }, price: { color: '#212529', fontWeight: '700' }, oldPrice: { color: '#969696', textDecorationLine: 'line-through' }, button: { backgroundColor: '#3167eb', borderRadius: 4, padding: 10, alignItems: 'center', justifyContent: 'center' }, buttonText: { color: '#fff', fontSize: 14 }, muted: { color: '#6c757d' },
  footer: { borderTopWidth: 1, borderColor: '#dee2e6', paddingHorizontal: 16, paddingVertical: 40 }, footerContent: { gap: 12 }, link: { color: '#3167eb', fontSize: 16 }, text: { color: '#212529', fontSize: 16 },
});
