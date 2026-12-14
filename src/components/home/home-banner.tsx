import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';
export function HomeBanner() {
  return <Image source={require('../../../assets/images/shop/banners/1.jpg')} accessibilityLabel="Store promotion" contentFit="cover" style={styles.banner} />;
}
const styles = StyleSheet.create({ banner: { width: '100%', aspectRatio: 4, borderRadius: 5, marginTop: 16, backgroundColor: '#f0f0f0' } });
