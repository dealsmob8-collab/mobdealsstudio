
import React from 'react';
import { User, Order } from '../types';
import { formatKES, priceLessTax } from '../lib/money';

interface AccountPageProps {
  user: User;
  onLogout: () => void;
  onNavigate: (page: any) => void;
}

const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-8821',
    date: 'Oct 12, 2023',
    total: 45000,
    status: 'DELIVERED',
    items: [{ name: 'Samsung Galaxy S21 FE', quantity: 1 }]
  },
  {
    id: 'ORD-9044',
    date: 'Dec 05, 2023',
    total: 12500,
    status: 'DELIVERED',
    items: [{ name: 'Sony Headphones WH-CH520', quantity: 1 }]
  },
  {
    id: 'ORD-9120',
    date: 'Jan 14, 2024',
    total: 89000,
    status: 'PROCESSING',
    items: [{ name: 'HP EliteBook 840 G5', quantity: 1 }]
  }
];

const AccountPage: React.FC<AccountPageProps> = ({ user, onLogout, onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-in fade-in duration-500">
      <div className="grid lg:grid-cols-12 gap-12">
        {/* Sidebar */}
        <div className="lg:col-span-4">
          <div className="bg-white border border-gray-100 p-8 shadow-sm">
            <div className="w-20 h-20 bg-brand-teal text-white rounded-full flex items-center justify-center text-3xl font-black italic mb-6">
              {user.name[0].toUpperCase()}
            </div>
            <h1 className="text-3xl font-black uppercase tracking-tighter italic mb-1">{user.name}</h1>
            <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-8">{user.email}</p>
            
            <div className="space-y-2">
              <button className="w-full text-left p-4 bg-gray-50 font-bold uppercase tracking-widest text-[10px] border-l-4 border-brand-teal">
                Order History
              </button>
              <button className="w-full text-left p-4 hover:bg-gray-50 font-bold uppercase tracking-widest text-[10px] text-gray-400 transition-colors">
                Profile Settings
              </button>
              <button className="w-full text-left p-4 hover:bg-gray-50 font-bold uppercase tracking-widest text-[10px] text-gray-400 transition-colors">
                Address Book
              </button>
              <button 
                onClick={() => { onLogout(); onNavigate('home'); }}
                className="w-full text-left p-4 hover:bg-red-50 font-bold uppercase tracking-widest text-[10px] text-red-600 transition-colors"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-8">
          <div className="mb-12">
            <h2 className="text-2xl font-black uppercase tracking-tighter italic mb-6 underline decoration-4 underline-offset-8 decoration-gray-100">Order History</h2>
            
            <div className="overflow-x-auto border border-gray-100">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="p-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Order ID</th>
                    <th className="p-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Date</th>
                    <th className="p-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Items</th>
                    <th className="p-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Status</th>
                    <th className="p-4 text-[10px] font-black uppercase tracking-widest text-gray-400 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {MOCK_ORDERS.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                      <td className="p-4 text-xs font-black">{order.id}</td>
                      <td className="p-4 text-xs font-medium text-gray-500">{order.date}</td>
                      <td className="p-4 text-xs font-medium">
                        {order.items.map(i => `${i.name} (x${i.quantity})`).join(', ')}
                      </td>
                      <td className="p-4">
                        <span className={`text-[9px] font-black tracking-widest uppercase px-2 py-1 ${
                          order.status === 'DELIVERED' ? 'bg-green-100 text-green-700' : 
                          order.status === 'PROCESSING' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="p-4 text-xs font-black text-right">{formatKES(priceLessTax(order.total))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-black text-white p-8">
            <h3 className="text-xl font-black uppercase tracking-tighter italic mb-2">Need Help?</h3>
            <p className="text-gray-400 text-xs uppercase tracking-widest mb-6 leading-relaxed">Our support team is available 24/7 for order inquiries.</p>
            <a 
              href="https://wa.me/254701499849" 
              target="_blank" 
              className="inline-block btn-brand px-8 py-3 font-bold uppercase tracking-widest text-[10px] transition-colors"
            >
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
