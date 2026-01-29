
import React, { useEffect, useRef, useState } from 'react';
import { CATEGORIES } from '../data/catalog';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: any) => void;
  activePage: string;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose, onNavigate, activePage }) => {
  const menuRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement;
      document.body.style.overflow = 'hidden';

      const menu = menuRef.current;
      if (menu) {
        const focusableElementsString = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
        const firstFocusable = menu.querySelectorAll(focusableElementsString)[0] as HTMLElement;
        if (firstFocusable) firstFocusable.focus();

        const handleKeyDown = (e: KeyboardEvent) => {
          if (e.key === 'Escape') onClose();
          if (e.key === 'Tab') {
            const focusableElements = menu.querySelectorAll(focusableElementsString);
            if (focusableElements.length === 0) return;
            const firstElement = focusableElements[0] as HTMLElement;
            const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

            if (e.shiftKey) {
              if (document.activeElement === firstElement) {
                lastElement.focus();
                e.preventDefault();
              }
            } else {
              if (document.activeElement === lastElement) {
                firstElement.focus();
                e.preventDefault();
              }
            }
          }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => {
          document.removeEventListener('keydown', handleKeyDown);
          document.body.style.overflow = '';
          if (previousFocusRef.current) previousFocusRef.current.focus();
        };
      }
    }
  }, [isOpen, onClose]);

  const mainNav = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Shop' },
    { id: 'deals', label: 'Deals', color: 'text-brand-orange' },
    { id: 'contact', label: 'Support' },
  ];

  return (
    <>
      {/* High-end Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[90] transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-out Menu Container */}
      <div 
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Main Navigation"
        className={`fixed top-0 left-0 h-full w-[85%] max-w-sm bg-white z-[100] shadow-2xl transition-transform duration-500 cubic-bezier(0.4, 0, 0.2, 1) transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} flex flex-col`}
      >
        {/* Branding Header */}
        <div className="p-6 border-b flex items-center justify-between bg-white text-black">
          <div className="flex flex-col leading-none">
            <span className="brand-logo text-2xl">
              <span className="text-brand-orange">MOB</span>
              <span className="text-brand-teal">DEALS</span>
            </span>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-orange-50 rounded-full transition-colors outline-none focus:ring-2 focus:ring-[color:var(--mob-orange)]"
            aria-label="Close menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-grow overflow-y-auto">
          {/* Mobile Search - Prominent Placement */}
          <div className="p-6 bg-gray-50 border-b border-gray-100">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Find your next deal..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border-2 border-gray-100 focus:border-[color:var(--deals-teal)] rounded-none py-3 pl-10 pr-4 text-sm font-bold outline-none transition-all shadow-sm"
              />
              <svg className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </div>
          </div>
          
          {/* Primary Navigation with Staggered Visual Feel */}
          <nav className="p-6 space-y-1">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-6">Menu Explorer</p>
            {mainNav.map((item, index) => (
              <button 
                key={item.id}
                onClick={() => { onNavigate(item.id); onClose(); }}
                style={{ transitionDelay: `${index * 50}ms` }}
                className={`group flex items-center justify-between w-full py-4 text-left text-2xl font-black uppercase tracking-tighter italic border-b border-gray-50 transition-all ${isOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'} ${activePage === item.id ? 'text-black' : 'text-gray-400 hover:text-[color:var(--mob-orange)]'}`}
              >
                <span className={item.color || ''}>{item.label}</span>
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className={`h-5 w-5 transition-transform duration-300 ${activePage === item.id ? 'translate-x-0' : '-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'}`} 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ))}
          </nav>

          {/* Featured Sections */}
          <div className="p-6 bg-gray-50/50">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-6">Top Departments</p>
            <div className="grid grid-cols-2 gap-3">
              {CATEGORIES.slice(0, 4).map(cat => (
                <button 
                  key={cat.id}
                  onClick={() => { onNavigate('shop'); onClose(); }}
                  className="bg-white p-3 border border-gray-100 flex flex-col items-center gap-2 hover:border-[color:var(--mob-orange)] transition-all"
                >
                  <img src={cat.image} className="w-10 h-10 rounded-full object-cover" alt={cat.name} />
                  <span className="text-[9px] font-black uppercase tracking-widest text-center leading-tight">{cat.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Action Footer */}
        <div className="p-6 border-t bg-white space-y-4">
          <div className="flex gap-2">
            <a 
              href="https://wa.me/254701499849"
              className="flex-grow btn-brand py-4 text-center text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Order via WhatsApp
            </a>
            <a 
              href="tel:+254701499849"
              className="bg-black text-white p-4 flex items-center justify-center transition-colors hover:bg-[color:var(--mob-orange)]"
              aria-label="Call support"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
              </svg>
            </a>
          </div>
          <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-[0.2em] text-gray-400 italic">
            <span>2hr Express Nairobi</span>
            <span>MobDeals HQ v1.0</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileMenu;
