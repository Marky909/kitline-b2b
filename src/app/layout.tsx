import type { Metadata, Viewport } from 'next';
import { Oswald, Space_Mono } from 'next/font/google';
import { CartProvider } from '@/components/cart/cart-context';
import { CartDrawer } from '@/components/cart/cart-drawer';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { MobileBottomBar } from '@/components/layout/mobile-bottom-bar';
import { BRAND_CONFIG } from '@/config/brand';
import { getSessionActor } from '@/lib/auth/session';
import './globals.css';

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-oswald',
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: '#0A0A0A',
};

export const metadata: Metadata = {
  title: {
    default: `${BRAND_CONFIG.name} — ${BRAND_CONFIG.tagline}`,
    template: `%s | ${BRAND_CONFIG.name}`,
  },
  description: BRAND_CONFIG.heroCopy,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  let isAdmin = false;
  try {
    const actor = await getSessionActor();
    isAdmin = actor?.role === 'admin';
  } catch {
    isAdmin = false;
  }

  return (
    <html lang="en" className={`${oswald.variable} ${spaceMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-background text-foreground font-mono">
        <CartProvider>
          <SiteHeader isAdmin={isAdmin} />
          <main className="flex-1 pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0">
            {children}
          </main>
          <SiteFooter />
          <MobileBottomBar />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
