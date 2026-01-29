
import React from 'react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-black text-white py-20 px-4 sm:px-6 lg:px-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
        <div className="col-span-2 md:col-span-1">
          <div className="mb-4">
            <span className="brand-logo text-3xl block">
              <span className="text-brand-orange">MOB</span>
              <span className="text-brand-teal">DEALS</span>
            </span>
          </div>
          <p className="text-xs text-gray-400 leading-loose uppercase tracking-wider mb-6">
            The heart of tech commerce in Kenya. Fastest delivery. Pure trust.
          </p>
          <div className="flex gap-4">
            {/* Social Placeholders */}
            <div className="h-8 w-8 bg-gray-900 rounded-full"></div>
            <div className="h-8 w-8 bg-gray-900 rounded-full"></div>
            <div className="h-8 w-8 bg-gray-900 rounded-full"></div>
          </div>
        </div>

        <div>
          <h4 className="text-[11px] font-black uppercase tracking-widest text-gray-400 mb-6">Shop Hub</h4>
          <ul className="space-y-4 text-xs font-bold uppercase tracking-widest">
            <li><button onClick={() => onNavigate('shop')} className="hover-orange">All Tech</button></li>
            <li><button onClick={() => onNavigate('deals')} className="hover-orange text-brand-orange">Flash Deals</button></li>
            <li><button onClick={() => onNavigate('contact')} className="hover-orange">Support</button></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] font-black uppercase tracking-widest text-gray-400 mb-6">Trust & Legals</h4>
          <ul className="space-y-4 text-xs font-bold uppercase tracking-widest">
            <li><button onClick={() => onNavigate('shipping')} className="hover-orange text-left">Shipping Policy</button></li>
            <li><button onClick={() => onNavigate('returns')} className="hover-orange text-left">Returns & Refunds</button></li>
            <li><button onClick={() => onNavigate('privacy')} className="hover-orange text-left">Privacy Policy</button></li>
            <li><button onClick={() => onNavigate('terms')} className="hover-orange text-left">Terms of Service</button></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] font-black uppercase tracking-widest text-gray-400 mb-6">HQ Contact</h4>
          <address className="not-italic text-xs font-bold uppercase tracking-widest leading-loose text-gray-300">
            Tembo House, Cooperative Moi Avenue<br />
            Opposite Bazaar, Nairobi Kenya<br />
            support@mobdeals.co.ke<br />
            +254 701 499 849
          </address>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between gap-4">
        <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">
          © 2026 MOBDEALS KENYA. ALL RIGHTS RESERVED.
        </p>
        <div className="flex items-center gap-4 grayscale opacity-50">
          <img src="https://picsum.photos/seed/mpesa/60/30" alt="M-Pesa" />
          <img src="https://picsum.photos/seed/visa/60/30" alt="Visa" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
