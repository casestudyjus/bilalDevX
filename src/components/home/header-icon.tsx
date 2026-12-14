import { Image } from 'expo-image';

const shapes = {
  menu: '<path d="M3 5h18M3 12h18M3 19h18"/>',
  email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  phone: '<path d="M6 3 3 5c0 8 8 16 16 16l2-3-5-4-2 2c-3-1-5-3-6-6l2-2z"/>',
  search: '<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',
  cart: '<path d="M2 4h3l2 11h12l3-8H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>',
} as const;

export function HeaderIcon({ name, size, color }: { name: keyof typeof shapes; size: number; color: string }) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${shapes[name]}</svg>`;
  return <Image source={{ uri: `data:image/svg+xml,${encodeURIComponent(svg)}` }} style={{ width: size, height: size }} contentFit="contain" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" />;
}
