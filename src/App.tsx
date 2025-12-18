import { useState, useEffect } from 'react';
import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { CollectionPage } from './components/CollectionPage';
import { ProductDetailPage } from './components/ProductDetailPage';
import { CustomPage } from './components/CustomPage';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { CartPage } from './components/CartPage';
import { FavoritesPage } from './components/FavoritesPage';
import { CheckoutPage } from './components/CheckoutPage';
import { Footer } from './components/Footer';
import { Toaster } from './components/ui/sonner';
import ChatWidget from './components/ChatWidget';

function AppContent() {
  const [currentRoute, setCurrentRoute] = useState(window.location.hash || '#/');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentRoute(window.location.hash || '#/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const renderPage = () => {
    // Normalizar la ruta
    const route = currentRoute.replace('#', '');

    if (route === '/' || route === '') {
      return <HomePage />;
    } else if (route === '/coleccion') {
      return <CollectionPage />;
    } else if (route.startsWith('/producto/')) {
      return <ProductDetailPage />;
    } else if (route === '/personalizados') {
      return <CustomPage />;
    } else if (route === '/sobre-mi') {
      return <AboutPage />;
    } else if (route === '/contacto') {
      return <ContactPage />;
    } else if (route === '/carrito') {
      return <CartPage />;
    } else if (route === '/favoritos') {
      return <FavoritesPage />;
    } else if (route === '/checkout') {
      return <CheckoutPage />;
    } else {
      // Página no encontrada - redirigir a home
      return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
      <Toaster />
      <ChatWidget />
    </CartProvider>
  );
}
