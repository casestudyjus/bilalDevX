import { useSyncExternalStore } from 'react';
import { Dimensions } from 'react-native';

function subscribe(onChange: () => void) {
  const subscription = Dimensions.addEventListener('change', onChange);
  return () => subscription.remove();
}

function getWidth() {
  return Dimensions.get('window').width;
}

export function useResponsiveWidth() {
  return useSyncExternalStore(subscribe, getWidth, () => 0);
}
