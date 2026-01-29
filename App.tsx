
import React, { useState, useEffect } from 'react';
import PromoBar from './components/PromoBar';
import Header from './components/Header';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import AccountModal from './components/AccountModal';
import MobileMenu from './components/MobileMenu';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import AccountPage from './pages/AccountPage';
import { useCart } from './services/cartStore';
import { Product, User } from './types';

type Page = 'home' | 'shop' | 'deals' | 'pdp' | 'contact' | 'cart' | 'shipping' | 'returns' | 'privacy' | 'terms' | 'account';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const { 
    items, addItem, updateQty, removeItem, subtotal, totalCount, isDrawerOpen, setIsDrawerOpen 
  } = useCart();

  useEffect(() => {
    const savedUser = localStorage.getItem('mobdeals_user');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        if (parsed && parsed.isLoggedIn) {
          setUser(parsed);
        }
      } catch (e) {
        console.error("Failed to parse user", e);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('mobdeals_user');
    setUser(null);
  };

  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    setIsAccountModalOpen(false);
  };

  // Simple Router Simulation
  const handleNavigate = (page: Page, product?: Product) => {
    if (page === 'account' && !user) {
      setIsAccountModalOpen(true);
      return;
    }
    setCurrentPage(page);
    if (product) setSelectedProduct(product);
    window.scrollTo(0, 0);
  };

  const onProductClick = (p: Product) => {
    handleNavigate('pdp', p);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onAddToCart={addItem} onProductClick={onProductClick} onNavigate={(p) => handleNavigate(p as Page)} />;
      case 'shop':
        return <ShopPage onAddToCart={addItem} onProductClick={onProductClick} onNavigate={(p) => handleNavigate(p as Page)} />;
      case 'deals':
        return <ShopPage onAddToCart={addItem} onProductClick={onProductClick} initialFilter="phones" onNavigate={(p) => handleNavigate(p as Page)} />;
      case 'pdp':
        return selectedProduct ? <ProductDetailPage product={selectedProduct} onAddToCart={addItem} onNavigate={(p) => handleNavigate(p as Page)} /> : null;
      case 'account':
        return user ? <AccountPage user={user} onLogout={handleLogout} onNavigate={(p) => handleNavigate(p as Page)} /> : null;
      case 'contact':
        return (
          <div className="max-w-5xl mx-auto py-20 px-4 text-center">
            <h1 className="text-4xl font-black uppercase tracking-tighter italic mb-6">Get in Touch</h1>
            <p className="text-gray-500 mb-12">Need help with an order? Our Nairobi-based support team is active 24/7 via WhatsApp.</p>
            <div className="grid md:grid-cols-2 gap-8 mb-10">
              <div className="bg-white p-12 border-2 border-[color:var(--deals-teal)]">
                <h3 className="text-xl font-black mb-4">WhatsApp Support</h3>
                <p className="text-xs uppercase tracking-widest text-gray-400 mb-6">Fastest response</p>
                <a href="https://wa.me/254701499849" target="_blank" rel="noopener noreferrer" className="btn-brand px-8 py-3 font-bold uppercase tracking-widest text-sm inline-block">Message Us</a>
              </div>
              <div className="bg-white p-12 border-2 border-[color:var(--mob-orange)]">
                <h3 className="text-xl font-black mb-4">Email Support</h3>
                <p className="text-xs uppercase tracking-widest text-gray-400 mb-6">We reply within 24 hours</p>
                <a href="mailto:support@mobdeals.co.ke" className="btn-outline-brand px-8 py-3 font-bold uppercase tracking-widest text-sm inline-block">Send Email</a>
              </div>
            </div>
            <div className="bg-gray-50 border border-gray-100 p-8 text-left max-w-3xl mx-auto">
              <h3 className="text-lg font-black uppercase tracking-widest mb-4">HQ Location & Contact</h3>
              <div className="text-sm text-gray-600 leading-relaxed">
                <p className="font-bold text-[color:var(--brand-ink)]">Tembo House, Cooperative Moi Avenue</p>
                <p>Opposite Bazaar, Nairobi Kenya</p>
                <p className="mt-4">Phone: +254 701 499 849</p>
                <p>Email: support@mobdeals.co.ke</p>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="max-w-3xl mx-auto py-20 px-4 prose">
            <h1 className="text-4xl font-black uppercase tracking-tighter italic mb-8">{currentPage.replace(/-/g, ' ')} Policy</h1>
            <p>At MobDeals, we believe in radical transparency. Our policies are designed to protect you and ensure the highest standards of commerce in Kenya.</p>
            <h3>1. Verified Standards</h3>
            <p>Every seller on our platform undergoes a rigorous vetting process to ensure all tech is genuine and locally supported.</p>
            <h3>2. Delivery Guarantee</h3>
            <p>Our fleet is dedicated to meeting the 2-hour window in Nairobi CBD and surrounding suburbs. Nationwide delivery is coordinated via premium couriers like Wells Fargo and G4S.</p>
            <p><em>Effective Date: January 2024</em></p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <PromoBar />
      <Header 
        cartCount={totalCount} 
        onCartClick={() => setIsDrawerOpen(true)} 
        onNavigate={(p) => handleNavigate(p as Page)}
        onAccountClick={() => user ? handleNavigate('account') : setIsAccountModalOpen(true)}
        onMenuClick={() => setIsMobileMenuOpen(true)}
        user={user}
        onLogout={handleLogout}
      />
      
      <main className="flex-grow">
        {renderPage()}
      </main>

      <Footer onNavigate={(p) => handleNavigate(p as Page)} />
      
      <CartDrawer 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        items={items} 
        subtotal={subtotal} 
        onUpdateQty={updateQty} 
        onRemove={removeItem}
        onNavigate={(p) => handleNavigate(p as Page)}
      />

      <MobileMenu 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
        onNavigate={handleNavigate} 
        activePage={currentPage}
      />

      <AccountModal 
        isOpen={isAccountModalOpen} 
        onClose={() => setIsAccountModalOpen(false)} 
        onLogin={handleLoginSuccess} 
      />

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/254701499849" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-600 text-white p-4 rounded-full shadow-2xl hover:bg-green-700 transition-all hover:scale-110 flex items-center justify-center"
        aria-label="Order on WhatsApp"
      >
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </div>
  );
};

export default App;
