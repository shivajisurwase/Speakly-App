import type { MetadataRoute } from 'next';
import { getT } from '@/lib/i18n/server';

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const t = await getT('Common');
  return {
    name: t('appName'),
    short_name: t('appName'),
    description: t('appDescription'),
    start_url: '/dashboard',
    display: 'standalone',
    background_color: '#f5f6f8',
    theme_color: '#007a84',
    icons: [{ src: '/icon.png', sizes: '512x512', type: 'image/png' }],
  };
}
