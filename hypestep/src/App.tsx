import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './components/pages/Home';
import { KicksFeed } from './components/pages/KicksFeed';
import { ProductDetail } from './components/pages/ProductDetail';
import { Vault } from './components/pages/Vault';
import { Checkout } from './components/pages/Checkout';
import { Page, Sneaker } from './types';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedSneaker, setSelectedSneaker] = useState<Sneaker | null>(null);

  const handleNavigate = (page: Page, sneaker?: Sneaker) => {
    setCurrentPage(page);
    if (sneaker) {
      setSelectedSneaker(sneaker);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'kicks':
        return <KicksFeed onNavigate={handleNavigate} />;
      case 'detail':
        return selectedSneaker ? (
          <ProductDetail sneaker={selectedSneaker} onNavigate={handleNavigate} />
        ) : (
          <Home onNavigate={handleNavigate} />
        );
      case 'vault':
        return <Vault onNavigate={handleNavigate} />;
      case 'checkout':
        return <Checkout onNavigate={handleNavigate} />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-black selection:bg-black selection:text-white">
      <Navbar onNavigate={handleNavigate} currentPage={currentPage} />
      
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
