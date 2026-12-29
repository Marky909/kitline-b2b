import type { MetadataRoute } from 'next';
import { BRAND_CONFIG } from '@/config/brand';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${BRAND_CONFIG.name} — ${BRAND_CONFIG.tagline}`,
    short_name: 'RetroKit B2B',
    description: BRAND_CONFIG.heroCopy,
    start_url: '/',
    display: 'standalone',
    background_color: '#FFFFFF',
    theme_color: '#0A0A0A',
    orientation: 'portrait',
    icons: [
      {
        src: '/images/products/ac-milan-2007-athens-retro-home.jpg',
        sizes: '512x512',
        type: 'image/jpeg',
      },
    ],
  };
}
