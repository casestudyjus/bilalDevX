import { Stack } from 'expo-router';
import { SampleCartProvider } from '@/contexts/sample-cart';

export default function RootLayout() {
  return <SampleCartProvider><Stack screenOptions={{ headerShown: false }} /></SampleCartProvider>;
}
