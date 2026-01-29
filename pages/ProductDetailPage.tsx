
import React, { useState, useEffect, useMemo } from 'react';
import { Product } from '../types';
import { formatKES, priceLessTax } from '../lib/money';
import { generateWhatsAppLink } from '../lib/whatsapp';

interface ProductDetailPageProps {
  product: Product | null;
  onAddToCart: (p: Product) => void;
  onNavigate: (page: string) => void;
}

const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ product, onAddToCart, onNavigate }) => {
  const [activeImg, setActiveImg] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isSyncing, setIsSyncing] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  
  // Simulation of verifying product data availability
  useEffect(() => {
    const verifyData = async () => {
      setIsSyncing(true);
      setFetchError(null);
      try {
        await new Promise(resolve => setTimeout(resolve, 600));
        if (!product) {
          throw new Error("This product is currently unavailable or has been removed from our catalog.");
        }
      } catch (err: any) {
        setFetchError(err.message);
      } finally {
        setIsSyncing(false);
      }
    };
    verifyData();
  }, [product]);

  // Check wishlist status
  useEffect(() => {
    if (product) {
      const wishlist = JSON.parse(localStorage.getItem('mobdeals_wishlist') || '[]');
      setIsWishlisted(wishlist.includes(product.id));
    }
  }, [product?.id]);

  const toggleWishlist = () => {
    if (!product) return;
    const wishlist = JSON.parse(localStorage.getItem('mobdeals_wishlist') || '[]');
    let updatedWishlist;
    
    if (isWishlisted) {
      updatedWishlist = wishlist.filter((id: string) => id !== product.id);
      setToastMessage('Removed from Wishlist');
    } else {
      updatedWishlist = [...wishlist, product.id];
      setToastMessage('Added to Wishlist');
    }

    localStorage.setItem('mobdeals_wishlist', JSON.stringify(updatedWishlist));
    setIsWishlisted(!isWishlisted);
    
    // Trigger Toast
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  // SEO Helpers
  const stripHtml = (html: string) => html.replace(/<[^>]*>?/gm, '').trim();

  // Generate JSON-LD Schema
  const jsonLd = useMemo(() => {
    if (!product) return null;

    const conditionMap = {
      "NEW": "https://schema.org/NewCondition",
      "REFURB": "https://schema.org/RefurbishedCondition",
      "EX-UK": "https://schema.org/UsedCondition"
    };

    const nextYear = new Date();
    nextYear.setFullYear(nextYear.getFullYear() + 1);

    return {
      "@context": "https://schema.org/",
      "@type": "Product",
      "name": product.name,
      "image": product.images,
      "description": stripHtml(product.short_html),
      "sku": product.sku,
      "mpn": product.sku,
      "brand": {
        "@type": "Brand",
        "name": product.brand
      },
      "category": product.category,
      "offers": {
        "@type": "Offer",
        "url": typeof window !== 'undefined' ? window.location.href : '',
        "priceCurrency": "KES",
        "price": priceLessTax(product.sale_price_kes),
        "priceValidUntil": nextYear.toISOString().split('T')[0],
        "itemCondition": conditionMap[product.condition] || "https://schema.org/NewCondition",
        "availability": product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
        "seller": {
          "@type": "Organization",
          "name": "MobDeals Kenya"
        }
      },
      "aggregateRating": product.rating_count > 0 ? {
        "@type": "AggregateRating",
        "ratingValue": product.rating_avg.toFixed(1),
        "bestRating": "5",
        "worstRating": "1",
        "reviewCount": product.rating_count
      } : undefined
    };
  }, [product]);

  if (isSyncing) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="inline-block w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Verifying Product Details...</p>
      </div>
    );
  }

  if (fetchError || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center animate-in fade-in">
        <div className="bg-white border-2 border-black p-12 inline-block shadow-2xl">
          <svg className="w-16 h-16 text-gray-300 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h2 className="text-3xl font-black uppercase italic tracking-tighter mb-4">Product Not Found</h2>
          <p className="text-gray-500 mb-8 max-w-sm mx-auto font-medium">
            {fetchError || "We couldn't find the item you're looking for. It might have sold out or been moved."}
          </p>
          <button 
            onClick={() => onNavigate('shop')}
            className="btn-brand px-10 py-4 font-bold uppercase tracking-widest text-xs transition-all"
          >
            Back to Catalog
          </button>
        </div>
      </div>
    );
  }

  const netOriginal = priceLessTax(product.original_price_kes);
  const netSale = priceLessTax(product.sale_price_kes);
  const savings = netOriginal - netSale;

  return (
    <div className="animate-in slide-in-from-bottom-4 duration-500 bg-white relative">
      {/* SEO Structured Data */}
      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      )}

      {/* Confirmation Toast */}
      <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] transition-all duration-500 transform ${showToast ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0 pointer-events-none'}`}>
        <div className="bg-black text-white px-8 py-4 shadow-2xl flex items-center gap-4 border border-gray-800">
          <svg className={`w-5 h-5 ${isWishlisted ? 'text-red-500' : 'text-gray-400'}`} fill={isWishlisted ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] whitespace-nowrap">{toastMessage}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <nav className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-8">
          <button onClick={() => onNavigate('home')} className="hover-orange">Home</button>
          <span>/</span>
          <button onClick={() => onNavigate('shop')} className="hover-orange">{product.category}</button>
          <span>/</span>
          <span className="text-black">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
            <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-y-auto max-h-[500px]">
              {product.images.map((img, i) => (
                <button key={i} onClick={() => setActiveImg(i)} className={`w-20 h-20 border-2 transition-all flex-shrink-0 ${activeImg === i ? 'border-black' : 'border-transparent'}`}>
                  <img src={img} className="w-full h-full object-cover" alt={`${product.name} thumbnail ${i}`} />
                </button>
              ))}
            </div>
            <div className="flex-grow aspect-square bg-gray-50 overflow-hidden">
              <img src={product.images[activeImg]} className="w-full h-full object-cover" alt={product.name} />
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-gray-100 text-black px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full">{product.condition}</span>
              <span className="flex items-center gap-1 text-[10px] font-bold text-brand-teal uppercase tracking-widest">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                Verified Seller
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-black tracking-tighter italic uppercase leading-none mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex gap-1 text-yellow-400 text-sm">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i}>{i < Math.floor(product.rating_avg) ? '★' : '☆'}</span>
                ))}
              </div>
              <span className="text-xs text-gray-500 font-bold">({product.rating_count} REVIEWS)</span>
            </div>

            <div className="bg-gray-50 p-6 mb-8 border border-gray-100">
              <div className="flex items-baseline gap-4 mb-1">
                <span className="text-4xl font-black">{formatKES(netSale)}</span>
                {savings > 0 && <span className="text-lg text-gray-400 line-through font-bold">{formatKES(netOriginal)}</span>}
              </div>
              {savings > 0 && <p className="text-sm font-bold text-brand-orange uppercase tracking-widest">Limited Time Offer: You save {formatKES(savings)}</p>}
            </div>

            <div className="mb-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className={`w-3 h-3 rounded-full ${product.stock > 10 ? 'bg-green-500' : 'bg-red-500 animate-pulse'}`}></span>
                <span className="text-sm font-bold uppercase tracking-widest">{product.stock > 10 ? 'In Stock & Ready to Ship' : `Hurry! Only ${product.stock} units left`}</span>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <button onClick={() => onAddToCart(product)} className="btn-brand py-4 px-8 font-bold uppercase tracking-widest text-sm transition-all shadow-xl">Add to Cart</button>
                <a href={generateWhatsAppLink([{ ...product, quantity: 1 }], priceLessTax(product.sale_price_kes))} target="_blank" rel="noopener noreferrer" className="btn-outline-brand py-4 px-8 font-bold uppercase tracking-widest text-sm transition-all text-center flex items-center justify-center gap-2">WhatsApp Order</a>
              </div>

              <button onClick={toggleWishlist} className="w-full border border-gray-200 py-3 flex items-center justify-center gap-3 hover:bg-gray-50 transition-all group">
                <svg className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 ${isWishlisted ? 'text-red-500' : 'text-gray-400'}`} fill={isWishlisted ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">{isWishlisted ? 'Saved to Wishlist' : 'Add to Wishlist'}</span>
              </button>
            </div>

            <div className="border-t pt-6 space-y-4">
              {[
                { label: 'Delivery', val: '2hrs in Nairobi | 24hrs Nationwide' },
                { label: 'Warranty', val: `${product.warranty_months} Months Local Warranty` },
                { label: 'Returns', val: '7-Day Hassle-Free Returns' },
                { label: 'Payment', val: 'Pay on Delivery (Nairobi) / M-Pesa' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between text-[11px] font-bold uppercase tracking-widest">
                  <span className="text-gray-400">{item.label}:</span>
                  <span className="text-black">{item.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-black">
          <div className="grid lg:grid-cols-12 gap-12 py-12">
            <div className="lg:col-span-4">
              <h2 className="text-2xl font-black uppercase tracking-tighter italic mb-4">Deep Insights</h2>
              <p className="text-gray-500 text-sm leading-relaxed">MobDeals brings you the finest selection of tech. We don't just sell; we curate devices that match the hustle and heart of Nairobi.</p>
            </div>
            <div className="lg:col-span-8">
              <div className="prose prose-sm max-w-none text-gray-700" dangerouslySetInnerHTML={{ __html: product.long_html }} />
              <div className="mt-12">
                <h3 className="text-lg font-black uppercase tracking-widest mb-6">Technical Specifications</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {Object.entries(product.specs).map(([k, v]) => (
                    <div key={k} className="flex justify-between py-3 border-b border-gray-100">
                      <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400">{k}</span>
                      <span className="text-sm font-semibold">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
