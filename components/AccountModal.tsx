
import React, { useState } from 'react';
import { User } from '../types';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: User) => void;
}

const AccountModal: React.FC<AccountModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [isLoginView, setIsLoginView] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock authentication
    const user: User = {
      name: isLoginView ? (formData.email.split('@')[0]) : formData.name,
      email: formData.email,
      isLoggedIn: true
    };
    localStorage.setItem('mobdeals_user', JSON.stringify(user));
    onLogin(user);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white w-full max-w-md p-8 shadow-2xl animate-in zoom-in-95 duration-200">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="text-center mb-8">
          <h2 className="text-3xl font-black italic tracking-tighter uppercase">
            {isLoginView ? 'Welcome Back' : 'Join the Mob'}
          </h2>
          <p className="text-gray-500 text-sm mt-2">
            {isLoginView ? 'Access your deals and order history.' : 'Get exclusive alerts and faster checkout.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLoginView && (
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Full Name</label>
              <input 
                required
                type="text" 
                className="w-full border-2 border-gray-100 p-3 text-sm focus:border-[color:var(--deals-teal)] outline-none transition-colors"
                placeholder="John Doe"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
          )}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Email Address</label>
            <input 
              required
              type="email" 
              className="w-full border-2 border-gray-100 p-3 text-sm focus:border-[color:var(--deals-teal)] outline-none transition-colors"
              placeholder="name@example.com"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Password</label>
            <input 
              required
              type="password" 
              className="w-full border-2 border-gray-100 p-3 text-sm focus:border-[color:var(--deals-teal)] outline-none transition-colors"
              placeholder="••••••••"
              value={formData.password}
              onChange={e => setFormData({...formData, password: e.target.value})}
            />
          </div>

          <button type="submit" className="w-full btn-brand py-4 font-bold uppercase tracking-widest text-sm transition-colors">
            {isLoginView ? 'Log In' : 'Create Account'}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <button 
            onClick={() => setIsLoginView(!isLoginView)}
            className="text-xs font-bold uppercase tracking-widest text-gray-400 hover-orange underline transition-colors"
          >
            {isLoginView ? "Don't have an account? Sign Up" : "Already have an account? Log In"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccountModal;
