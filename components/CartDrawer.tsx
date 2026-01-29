
import React, { useEffect, useRef } from 'react';
import { CartItem } from '../types';
import { formatKES, priceLessTax } from '../lib/money';
import { generateWhatsAppLink } from '../lib/whatsapp';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  subtotal: number;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onNavigate: (page: string) => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ 
  isOpen, onClose, items, subtotal, onUpdateQty, onRemove, onNavigate 
}) => {
  const drawerRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      // Save current focus to restore it later when closing
      previousFocusRef.current = document.activeElement as HTMLElement;

      const drawer = drawerRef.current;
      if (drawer) {
        // Selector for all potentially focusable elements
        const focusableElementsString = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
        
        // Initial focus: Set to the first interactive element (usually the close button)
        const initialFocusable = drawer.querySelectorAll(focusableElementsString)[0] as HTMLElement;
        if (initialFocusable) {
          initialFocusable.focus();
        }

        const handleKeyDown = (e: KeyboardEvent) => {
          if (e.key === 'Escape') {
            onClose();
            return;
          }

          if (e.key === 'Tab') {
            // Re-query focusable elements in case the cart content changed (items removed)
            const focusableElements = drawer.querySelectorAll(focusableElementsString);
            if (focusableElements.length === 0) return;

            const firstElement = focusableElements[0] as HTMLElement;
            const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

            if (e.shiftKey) { // Shift + Tab (Backward)
              if (document.activeElement === firstElement) {
                lastElement.focus();
                e.preventDefault();
              }
            } else { // Tab (Forward)
              if (document.activeElement === lastElement) {
                firstElement.focus();
                e.preventDefault();
              }
            }
          }
        };

        document.addEventListener('keydown', handleKeyDown);
        
        // Prevent background scrolling when drawer is open
        document.body.style.overflow = 'hidden';

        return () => {
          document.removeEventListener('keydown', handleKeyDown);
          document.body.style.overflow = '';
          // Restore focus to the trigger element
          if (previousFocusRef.current) {
            previousFocusRef.current.focus();
          }
        };
      }
    }
  }, [isOpen, onClose]);

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/40 z-[60] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div 
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl transition-transform duration-300 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}
      >
        <div className="p-4 border-b flex items-center justify-between">
          <h2 id="cart-drawer-title" className="text-lg font-black uppercase tracking-tighter italic">Your Bag ({items.length})</h2>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-gray-100 rounded-full transition-colors outline-none focus:ring-2 focus:ring-black"
            aria-label="Close cart drawer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-4 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <p className="text-gray-400 font-bold uppercase tracking-widest text-xs mb-4">Your cart is empty</p>
              <button 
                onClick={() => { onClose(); onNavigate('shop'); }}
                className="btn-brand px-8 py-3 font-bold uppercase tracking-widest text-xs transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
              >
                Shop Now
              </button>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} className="flex gap-4 border-b border-gray-100 pb-4 last:border-0">
                <img src={item.images[0]} className="h-20 w-20 object-cover bg-gray-50 flex-shrink-0" alt={item.name} />
                <div className="flex-grow min-w-0">
                  <h4 className="text-sm font-bold leading-tight mb-1 truncate">{item.name}</h4>
                  <p className="text-xs text-gray-500 mb-2 font-medium">{formatKES(priceLessTax(item.sale_price_kes))}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-gray-200 bg-white">
                      <button 
                        onClick={() => onUpdateQty(item.id, -1)}
                        className="px-3 py-1 text-gray-500 hover:bg-gray-50 transition-colors focus:bg-gray-100 outline-none"
                        aria-label={`Decrease quantity of ${item.name}`}
                      >-</button>
                      <span className="px-2 text-xs font-bold w-8 text-center" aria-label="Quantity">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQty(item.id, 1)}
                        className="px-3 py-1 text-gray-500 hover:bg-gray-50 transition-colors focus:bg-gray-100 outline-none"
                        aria-label={`Increase quantity of ${item.name}`}
                      >+</button>
                    </div>
                    <button 
                      onClick={() => onRemove(item.id)}
                      className="text-[10px] font-bold uppercase text-red-500 hover:text-red-700 underline transition-colors outline-none focus:ring-1 focus:ring-red-500 p-1"
                      aria-label={`Remove ${item.name} from cart`}
                    >Remove</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t space-y-4 bg-gray-50">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs uppercase tracking-widest text-gray-500">Order Subtotal</span>
              <span className="font-black text-xl italic">{formatKES(subtotal)}</span>
            </div>
            <a 
              href={generateWhatsAppLink(items, subtotal)}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full btn-brand text-center py-4 font-bold uppercase tracking-widest text-sm transition-colors shadow-lg focus:ring-4 focus:ring-orange-500/20"
            >
              Checkout on WhatsApp
            </a>
            <button 
              onClick={() => { onClose(); onNavigate('shop'); }}
              className="block w-full text-center text-[10px] font-bold uppercase tracking-widest underline py-2 hover-orange transition-colors outline-none focus:text-black"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
