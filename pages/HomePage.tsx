
import React, { useEffect, useState } from 'react';
import { CATEGORIES, PRODUCTS, TESTIMONIALS } from '../data/catalog';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';

interface HomePageProps {
  onAddToCart: (p: Product) => void;
  onProductClick: (p: Product) => void;
  onNavigate: (page: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onAddToCart, onProductClick, onNavigate }) => {
  const featured = PRODUCTS.slice(0, 8);
  const trending = PRODUCTS.slice(8, 16);
  const heroItems = [
    { label: 'Laptop', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=700&h=700&auto=format&fit=crop' },
    { label: 'Smartphone', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=700&h=700&auto=format&fit=crop' },
    { label: 'External SSD', image: 'https://images.unsplash.com/photo-1587831990711-23ca6441447b?q=80&w=700&h=700&auto=format&fit=crop' },
    { label: 'Keyboard', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=700&h=700&auto=format&fit=crop' },
    { label: 'Mouse', image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?q=80&w=700&h=700&auto=format&fit=crop' },
    { label: 'Wi-Fi Router', image: 'https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?q=80&w=700&h=700&auto=format&fit=crop' },
    { label: 'Desktop Tower', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=700&h=700&auto=format&fit=crop' },
    { label: 'All-in-One PC', image: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=700&h=700&auto=format&fit=crop' },
  ];
  const [saleEndsAt] = useState(() => {
    const now = new Date();
    const end = new Date(now);
    end.setHours(end.getHours() + 36);
    return end;
  });
  const [timeLeft, setTimeLeft] = useState(() => {
    const total = saleEndsAt.getTime() - Date.now();
    const safeTotal = Math.max(0, total);
    return {
      days: Math.floor(safeTotal / (1000 * 60 * 60 * 24)),
      hours: Math.floor((safeTotal / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((safeTotal / (1000 * 60)) % 60),
      seconds: Math.floor((safeTotal / 1000) % 60),
    };
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const total = saleEndsAt.getTime() - Date.now();
      const safeTotal = Math.max(0, total);
      setTimeLeft({
        days: Math.floor(safeTotal / (1000 * 60 * 60 * 24)),
        hours: Math.floor((safeTotal / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((safeTotal / (1000 * 60)) % 60),
        seconds: Math.floor((safeTotal / 1000) % 60),
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [saleEndsAt]);

  return (
    <div className="animate-in fade-in duration-500">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-teal-50">
        <div className="absolute -top-28 -right-28 w-72 h-72 bg-[color:var(--mob-orange)]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-[color:var(--deals-teal)]/20 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/80 border border-orange-100 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-brand-orange mb-6">
              <span className="h-2 w-2 rounded-full bg-brand-orange"></span>
              Flash Sale Live
            </div>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight text-[color:var(--brand-ink)] mb-4">
              Power up your setup with laptops, phones, storage, and accessories.
            </h1>
            <p className="text-lg text-gray-700 mb-6 max-w-xl leading-relaxed">
              Only curated gear. Ready to ship today.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <button 
                onClick={() => onNavigate('shop')}
                className="btn-brand px-10 py-4 font-bold uppercase tracking-widest text-sm transition-all"
              >
                Shop Flash Sale
              </button>
              <button 
                onClick={() => onNavigate('contact')}
                className="btn-outline-brand px-10 py-4 font-bold uppercase tracking-widest text-sm transition-all"
              >
                Support Hub
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {[
                { label: 'Days', value: timeLeft.days },
                { label: 'Hours', value: timeLeft.hours },
                { label: 'Minutes', value: timeLeft.minutes },
                { label: 'Seconds', value: timeLeft.seconds },
              ].map((item) => (
                <div key={item.label} className="bg-white border border-gray-100 px-4 py-3 min-w-[90px] text-center shadow-sm">
                  <div className="text-2xl font-black text-[color:var(--brand-ink)]">{String(item.value).padStart(2, '0')}</div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {heroItems.map((item) => (
              <div key={item.label} className="group relative rounded-xl overflow-hidden border border-white/70 bg-white/70 shadow-sm">
                <img src={item.image} alt={item.label} className="h-28 w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-x-0 bottom-0 bg-white/90 px-2 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-700">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flash Sale Strip */}
      <section className="bg-white border-b border-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-orange mb-2">Flash Sale</p>
            <h2 className="text-2xl md:text-3xl font-black tracking-tight text-[color:var(--brand-ink)]">
              Limited-time steals on phones, laptops, storage, and accessories.
            </h2>
            <p className="text-sm text-gray-500 mt-2">Countdown is live. Prices drop fast.</p>
          </div>
          <button onClick={() => onNavigate('shop')} className="btn-brand px-8 py-3 text-xs font-bold uppercase tracking-widest">
            Shop Flash Deals
          </button>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="bg-white border-b py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { title: 'Verified Sellers', desc: '100% Genuine Tech', icon: '✅' },
            { title: 'M-Pesa Safe', desc: 'Secure Payments', icon: '📱' },
            { title: '2hr Delivery', desc: 'Nairobi Express', icon: '⚡' },
            { title: 'Local Warranty', desc: 'Up to 12 Months', icon: '🛡️' },
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center md:items-start text-center md:text-left">
              <span className="text-2xl mb-2">{item.icon}</span>
              <h3 className="text-sm font-bold uppercase tracking-tight">{item.title}</h3>
              <p className="text-xs text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-black uppercase tracking-tighter italic">Top Departments</h2>
          <button onClick={() => onNavigate('shop')} className="text-xs font-bold uppercase tracking-widest underline hover-orange">View All</button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map(cat => (
            <button 
              key={cat.id}
              onClick={() => onNavigate('shop')}
              className="group flex flex-col items-center gap-4 p-4 border border-gray-100 hover:border-[color:var(--mob-orange)] transition-all"
            >
              <div className="h-24 w-24 rounded-full overflow-hidden">
                <img src={cat.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform" alt={cat.name} />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest">{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-black uppercase tracking-tighter italic">Today's Hot Picks</h2>
            <div className="h-1 flex-grow mx-8 bg-[color:var(--deals-teal)] hidden md:block" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featured.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={onAddToCart} 
                onClick={onProductClick}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white border-y">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-black uppercase tracking-tighter italic mb-4">Loved by 50,000+ Kenyans</h2>
            <p className="text-gray-500 text-sm">Real feedback from verified buyers across the nation.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map(t => (
              <div key={t.id} className="bg-gray-50 p-8 flex flex-col">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className={i < t.rating ? 'text-yellow-400' : 'text-gray-300'}>★</span>
                  ))}
                </div>
                <p className="text-sm italic text-gray-700 flex-grow mb-6">"{t.content}"</p>
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-widest">{t.name}</h4>
                  <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">{t.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-black py-20 text-white text-center">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="text-2xl font-black uppercase tracking-tighter italic mb-2">Join the Mob</h2>
          <p className="text-gray-400 text-sm mb-8">Get exclusive price drops and flash sale alerts before anyone else.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-grow bg-gray-900 border-none px-6 py-4 text-sm focus:ring-1 focus:ring-[color:var(--mob-orange)] outline-none"
            />
            <button className="btn-brand px-8 py-4 font-bold uppercase tracking-widest text-xs transition-colors">
              Join Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
