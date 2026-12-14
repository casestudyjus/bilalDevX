import { useLocalSearchParams } from 'expo-router';
import { CatalogScreen } from '@/screens/catalog-screen';

export default function SearchResultScreen() {
  const { q } = useLocalSearchParams<{ q?: string | string[] }>();
  return <CatalogScreen query={Array.isArray(q) ? q[0] ?? '' : q ?? ''} />;
}
