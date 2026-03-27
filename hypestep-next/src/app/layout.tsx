import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Toaster } from 'sonner';
import { ThemeProvider } from '@/components/ThemeProvider';
import { CustomCursor } from '@/components/CustomCursor';
import { PageTransition } from '@/components/PageTransition';
import { MusicPlayer } from '@/components/MusicPlayer';
import { ActivityToast } from '@/components/ActivityToast';
import { WelcomeBanner } from '@/components/WelcomeBanner';
import { FlashSaleBanner } from '@/components/FlashSaleBanner';
import { ScrollToTop } from '@/components/ScrollToTop';
import { AbandonedCartPopup } from '@/components/AbandonedCartPopup';
import { FreeShippingBar } from '@/components/FreeShippingBar';
import { MobileBottomNav } from '@/components/MobileBottomNav';

export const metadata: Metadata = {
  title: 'EliteShoes - Zapatillas Exclusivas y Streetwear',
  description: 'Zapatillas exclusivas y ropa streetwear — Autenticidad garantizada en cada par.',
  manifest: '/manifest.json',
  themeColor: '#000000',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="antialiased bg-white text-black dark:bg-[#0a0a0a] dark:text-white selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black min-h-screen flex flex-col transition-colors duration-500">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <CustomCursor />
          <MusicPlayer />
          <ActivityToast />
          <WelcomeBanner />
          <AbandonedCartPopup />
          <ScrollToTop />
          <FlashSaleBanner />
          <FreeShippingBar />
          <Navbar />
          <PageTransition>
            <main className="flex-1 pb-0 md:pb-0">
              {children}
            </main>
            <Footer />
          </PageTransition>
          <MobileBottomNav />
          <Toaster position="bottom-right" className="font-sans" />
        </ThemeProvider>
      </body>
    </html>
  );
}
