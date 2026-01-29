
import React from 'react';
import { User } from '../types';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  onNavigate: (page: string) => void;
  onAccountClick: () => void;
  onMenuClick: () => void;
  user: User | null;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ 
  cartCount, onCartClick, onNavigate, onAccountClick, onMenuClick, user, onLogout 
}) => {
  return (
    <header className="bg-white border-b border-gray-100 sticky top-8 z-40 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 md:h-24 flex items-center justify-between">
        <div className="flex items-center gap-4 md:gap-8">
          {/* Mobile Menu Toggle */}
          <button 
            onClick={onMenuClick}
            className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <button onClick={() => onNavigate('home')} className="flex items-center gap-2">
            <div className="flex flex-col items-start leading-none">
              <span className="brand-logo text-2xl md:text-3xl">
                <span className="text-brand-orange">MOB</span>
                <span className="text-brand-teal">DEALS</span>
              </span>
            </div>
          </button>
          
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-gray-600">
            <button onClick={() => onNavigate('shop')} className="hover-orange transition-colors">Shop</button>
            <button onClick={() => onNavigate('deals')} className="hover-orange transition-colors">Deals</button>
            <button onClick={() => onNavigate('contact')} className="hover-orange transition-colors">Support</button>
          </nav>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <div className="hidden sm:block relative">
            <input 
              type="text" 
              placeholder="Search products..." 
              className="bg-gray-100 border-none rounded-full px-4 py-2 text-sm w-32 md:w-48 focus:w-64 transition-all focus:ring-2 focus:ring-[color:var(--deals-teal)] outline-none"
            />
          </div>
          
          {/* Account Button */}
          <div className="flex items-center gap-1">
            {user ? (
              <div className="relative group">
                <button 
                  onClick={() => onNavigate('account')}
                  className="flex items-center gap-2 p-2 hover:bg-orange-50 rounded-full transition-colors"
                >
                  <div className="w-6 h-6 bg-brand-teal text-white text-[10px] flex items-center justify-center rounded-full font-bold">
                    {user.name[0].toUpperCase()}
                  </div>
                  <span className="hidden lg:block text-xs font-bold uppercase tracking-widest">{user.name.split(' ')[0]}</span>
                </button>
                <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-100 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all py-2">
                  <div className="px-4 py-2 border-b border-gray-50 mb-2">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Signed in as</p>
                    <p className="text-xs font-bold truncate">{user.email}</p>
                  </div>
                  <button onClick={() => onNavigate('account')} className="w-full text-left px-4 py-2 text-xs font-bold uppercase tracking-widest hover:bg-gray-50">
                    My Account
                  </button>
                  <button onClick={onLogout} className="w-full text-left px-4 py-2 text-xs font-bold uppercase tracking-widest text-red-600 hover:bg-red-50">
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <button 
                onClick={onAccountClick}
                className="p-2 hover:bg-orange-50 rounded-full transition-colors flex items-center gap-2"
                aria-label="Account"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </button>
            )}
          </div>

          <button 
            onClick={onCartClick}
            className="relative p-2 hover:bg-orange-50 rounded-full transition-colors"
            aria-label="View Cart"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-brand-orange text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center border-2 border-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
