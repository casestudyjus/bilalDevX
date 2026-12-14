import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HomeHeader } from '@/components/home/home-header';
import { HomeBanner } from '@/components/home/home-banner';
import { PopularProducts } from '@/components/home/popular-products';
import { HomeFooter } from '@/components/home/home-footer';

export default function HomeScreen() {
  return <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
    <ScrollView keyboardShouldPersistTaps="handled">
      <HomeHeader />
      <View style={styles.container}><HomeBanner /><PopularProducts /></View>
      <HomeFooter />
    </ScrollView>
  </SafeAreaView>;
}
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  container: { width: '100%', maxWidth: 1140, alignSelf: 'center', paddingHorizontal: 16 },
});
