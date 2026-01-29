
import React from 'react';
import { Product } from '../types';
import { formatKES, priceLessTax } from '../lib/money';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
  onClick: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onClick }) => {
  const netOriginal = priceLessTax(product.original_price_kes);
  const netSale = priceLessTax(product.sale_price_kes);
  const savings = netOriginal - netSale;

  return (
    <div className="group relative bg-white flex flex-col h-full border border-gray-100 hover:border-[color:var(--mob-orange)] transition-all duration-300">
      <div 
        className="aspect-square w-full overflow-hidden bg-gray-50 cursor-pointer"
        onClick={() => onClick(product)}
      >
        <img 
          src={product.images[0]} 
          alt={product.name} 
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.badges.length > 0 && (
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.badges.map(badge => (
              <span key={badge} className="bg-black text-white text-[10px] px-2 py-1 font-bold tracking-wider">
                {badge}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <div className="flex items-center gap-1 mb-1">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{product.brand}</span>
          <span className="text-[10px] text-gray-300">•</span>
          <span className="text-[10px] font-bold text-brand-teal uppercase tracking-widest">{product.condition}</span>
        </div>
        
        <h3 
          className="text-sm font-semibold mb-2 line-clamp-2 hover:underline cursor-pointer flex-grow"
          onClick={() => onClick(product)}
        >
          {product.name}
        </h3>

        <div className="mb-4">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-extrabold">{formatKES(netSale)}</span>
            {savings > 0 && (
              <span className="text-xs text-gray-400 line-through">{formatKES(netOriginal)}</span>
            )}
          </div>
          {savings > 0 && (
            <span className="text-[10px] font-bold text-brand-orange">SAVE {formatKES(savings)}</span>
          )}
        </div>

        <button 
          onClick={() => onAddToCart(product)}
          className="w-full btn-brand py-2 text-xs font-bold uppercase tracking-widest transition-colors"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
