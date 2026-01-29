
import React, { useState, useMemo, useEffect } from 'react';
import { PRODUCTS, CATEGORIES } from '../data/catalog';
import ProductCard from '../components/ProductCard';
import { Product, Condition } from '../types';
import { priceLessTax } from '../lib/money';

interface ShopPageProps {
  onAddToCart: (p: Product) => void;
  onProductClick: (p: Product) => void;
  onNavigate: (page: string) => void;
  initialFilter?: string;
}

const ShopPage: React.FC<ShopPageProps> = ({ onAddToCart, onProductClick, onNavigate, initialFilter }) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(initialFilter || 'all');
  const [sort, setSort] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(12);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Filter States
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedConditions, setSelectedConditions] = useState<Condition[]>([]);
  const [selectedWarranties, setSelectedWarranties] = useState<number[]>([]);

  const conditions: Condition[] = ["NEW", "REFURB", "EX-UK"];

  // Simulation of API Data Fetching
  const loadData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await new Promise(resolve => setTimeout(resolve, 600));
      if (Math.random() < 0.01) { 
        throw new Error("Unable to establish connection to MobDeals catalog server.");
      }
    } catch (err: any) {
      setError(err.message || "A critical error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const brands = useMemo(() => Array.from(new Set(PRODUCTS.map(p => p.brand))).sort(), []);

  // Reset to first page when filters or page size change
  useEffect(() => {
    setCurrentPage(1);
  }, [search, category, sort, selectedBrands, selectedConditions, selectedWarranties, itemsPerPage]);

  const toggleCondition = (cond: Condition) => {
    setSelectedConditions(prev => 
      prev.includes(cond) ? prev.filter(c => c !== cond) : [...prev, cond]
    );
  };

  const filteredProducts = useMemo(() => {
    let items = [...PRODUCTS].filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                            p.brand.toLowerCase().includes(search.toLowerCase());
      const matchesCat = category === 'all' || p.category === category;
      const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(p.brand);
      const matchesCondition = selectedConditions.length === 0 || selectedConditions.includes(p.condition);
      const matchesWarranty = selectedWarranties.length === 0 || selectedWarranties.includes(p.warranty_months);
      
      return matchesSearch && matchesCat && matchesBrand && matchesCondition && matchesWarranty;
    });

    if (sort === 'low-high') items.sort((a, b) => priceLessTax(a.sale_price_kes) - priceLessTax(b.sale_price_kes));
    if (sort === 'high-low') items.sort((a, b) => priceLessTax(b.sale_price_kes) - priceLessTax(a.sale_price_kes));
    if (sort === 'popular') items.sort((a, b) => b.rating_count - a.rating_count);
    if (sort === 'newest') items.sort((a, b) => b.id.localeCompare(a.id)); 

    return items;
  }, [search, category, sort, selectedBrands, selectedConditions, selectedWarranties]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProducts, currentPage, itemsPerPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getPageNumbers = () => {
    const pages = [];
    const windowSize = 2;
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= currentPage - windowSize && i <= currentPage + windowSize)) {
        pages.push(i);
      } else if (i === currentPage - windowSize - 1 || i === currentPage + windowSize + 1) {
        pages.push('...');
      }
    }
    return pages.filter((item, pos, self) => item !== '...' || self[pos - 1] !== '...');
  };

  const clearAllFilters = () => {
    setSelectedBrands([]);
    setSelectedConditions([]);
    setSelectedWarranties([]);
    setCategory('all');
    setSearch('');
  };

  const selectedCategoryName = useMemo(() => {
    if (category === 'all') return null;
    return CATEGORIES.find(c => c.id === category)?.name;
  }, [category]);

  const activeBrandString = useMemo(() => {
    if (selectedBrands.length === 0) return null;
    if (selectedBrands.length === 1) return selectedBrands[0];
    return "Multiple Brands";
  }, [selectedBrands]);

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <div className="inline-block p-6 bg-red-50 border-2 border-red-600 mb-8">
          <h2 className="text-2xl font-black uppercase italic tracking-tighter mb-2">Sync Error</h2>
          <p className="text-gray-600 text-sm">{error}</p>
        </div>
        <button onClick={loadData} className="btn-brand px-8 py-3 font-bold uppercase tracking-widest text-xs">Try Again</button>
      </div>
    );
  }

  const resultStart = (currentPage - 1) * itemsPerPage + 1;
  const resultEnd = Math.min(currentPage * itemsPerPage, filteredProducts.length);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-in fade-in duration-500">
      
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-8">
        <button onClick={() => onNavigate('home')} className="hover-orange transition-colors">Home</button>
        <span className="text-gray-200">/</span>
        <button 
          onClick={() => {
            clearAllFilters();
            setCategory('all');
          }} 
          className={`transition-colors ${category === 'all' && selectedBrands.length === 0 ? 'text-black' : 'hover-orange'}`}
        >
          Shop
        </button>
        {selectedCategoryName && (
          <>
            <span className="text-gray-200">/</span>
            <button 
              onClick={() => {
                setSelectedBrands([]);
                setCategory(category);
              }}
              className={`transition-colors ${selectedBrands.length === 0 ? 'text-black font-black' : 'hover-orange'}`}
            >
              {selectedCategoryName}
            </button>
          </>
        )}
        {activeBrandString && (
          <>
            <span className="text-gray-200">/</span>
            <span className="text-black font-black">{activeBrandString}</span>
          </>
        )}
      </nav>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <h1 className="text-5xl font-black uppercase tracking-tighter italic mb-2">
            {selectedCategoryName || 'The Catalog'}
          </h1>
          <div className="flex items-center gap-3">
            <p className="text-sm text-gray-500 font-bold uppercase tracking-widest">
              {isLoading ? 'Fetching Catalog...' : `Found ${filteredProducts.length} Results`}
            </p>
            {!isLoading && filteredProducts.length > 0 && (
              <span className="text-[10px] bg-gray-100 px-2 py-0.5 font-bold rounded text-gray-400">
                SHOWING {resultStart}–{resultEnd}
              </span>
            )}
          </div>
        </div>
        
        {!isLoading && (
          <div className="flex flex-wrap gap-3">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-white border-2 border-gray-100 rounded-none px-4 py-2 text-sm focus:border-[color:var(--deals-teal)] outline-none w-full md:w-48"
              />
            </div>
            <select 
              value={sort} 
              onChange={(e) => setSort(e.target.value)}
              className="bg-white border-2 border-gray-100 rounded-none px-4 py-2 text-xs font-bold uppercase tracking-widest outline-none focus:border-[color:var(--deals-teal)]"
            >
              <option value="newest">Newest</option>
              <option value="popular">Popular</option>
              <option value="low-high">Price Low-High</option>
              <option value="high-low">Price High-Low</option>
            </select>
            <select 
              value={itemsPerPage} 
              onChange={(e) => setItemsPerPage(Number(e.target.value))}
              className="bg-white border-2 border-gray-100 rounded-none px-4 py-2 text-xs font-bold uppercase tracking-widest outline-none focus:border-[color:var(--deals-teal)]"
            >
              <option value={12}>12 Per Page</option>
              <option value={24}>24 Per Page</option>
              <option value={48}>48 Per Page</option>
            </select>
          </div>
        )}
      </div>

      {!isLoading && (
        <div className="mb-12 border-y border-gray-100 py-6">
          <div className="flex flex-col gap-6">
            {/* Condition Selection Bar */}
            <div className="flex items-center gap-4 overflow-x-auto no-scrollbar py-2">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-black whitespace-nowrap">Filter Condition:</span>
              <div className="flex items-center gap-2">
                {conditions.map(c => (
                  <button 
                    key={c}
                    onClick={() => toggleCondition(c)}
                    className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest border transition-all ${selectedConditions.includes(c) ? 'bg-brand-teal text-white border-brand-teal shadow-lg' : 'bg-white text-gray-400 border-gray-100 hover:border-[color:var(--mob-orange)]'}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Department Selection Bar */}
            <div className="flex items-center gap-4 overflow-x-auto no-scrollbar pb-2">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-black whitespace-nowrap">Department:</span>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setCategory('all')} 
                  className={`px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest border transition-all ${category === 'all' ? 'bg-brand-teal text-white border-brand-teal' : 'bg-white text-gray-400 border-gray-100 hover:border-[color:var(--mob-orange)]'}`}
                >
                  All
                </button>
                {CATEGORIES.map(cat => (
                  <button 
                    key={cat.id} 
                    onClick={() => setCategory(cat.id)} 
                    className={`px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest border transition-all ${category === cat.id ? 'bg-brand-teal text-white border-brand-teal' : 'bg-white text-gray-400 border-gray-100 hover:border-[color:var(--mob-orange)]'}`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="bg-gray-100 aspect-square animate-pulse border border-gray-100" />
          ))}
        </div>
      ) : (
        <>
          {/* Active Filter Chips Bar */}
          {(selectedConditions.length > 0 || selectedBrands.length > 0) && (
            <div className="flex flex-wrap items-center gap-3 mb-8 animate-in slide-in-from-top-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-900">Active Filters:</span>
              <div className="flex flex-wrap gap-2">
                {selectedConditions.map(c => (
                  <button 
                    key={c} 
                    onClick={() => toggleCondition(c)} 
                    className="group bg-brand-teal text-white text-[9px] font-black uppercase tracking-widest px-3 py-1 flex items-center gap-2 hover:bg-[color:var(--mob-orange)] transition-colors"
                  >
                    {c}
                    <span className="text-[14px] leading-none group-hover:rotate-90 transition-transform">×</span>
                  </button>
                ))}
                {selectedBrands.map(b => (
                  <button 
                    key={b} 
                    onClick={() => setSelectedBrands(prev => prev.filter(x => x !== b))} 
                    className="group bg-gray-100 text-black text-[9px] font-black uppercase tracking-widest px-3 py-1 flex items-center gap-2 hover:bg-red-600 hover:text-white transition-colors"
                  >
                    {b}
                    <span className="text-[14px] leading-none group-hover:rotate-90 transition-transform">×</span>
                  </button>
                ))}
                <button 
                  onClick={clearAllFilters}
                  className="text-[10px] font-bold uppercase tracking-widest text-red-600 underline hover:text-red-800 transition-colors ml-2"
                >
                  Clear All
                </button>
              </div>
            </div>
          )}

          <div className="grid lg:grid-cols-12 gap-12">
            {/* Sidebar Filters - Desktop */}
            <div className="hidden lg:block lg:col-span-3 space-y-8">
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-gray-400">Brands</h4>
                <div className="flex flex-wrap gap-2">
                  {brands.map(b => (
                    <button 
                      key={b} 
                      onClick={() => setSelectedBrands(prev => prev.includes(b) ? prev.filter(x => x !== b) : [...prev, b])} 
                      className={`px-2 py-1 text-[9px] font-black uppercase tracking-widest border ${selectedBrands.includes(b) ? 'bg-brand-teal text-white border-brand-teal' : 'bg-white text-gray-400 border-gray-100 hover:border-[color:var(--mob-orange)]'}`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-gray-400">Warranty</h4>
                <div className="flex flex-col gap-1">
                  {[6, 12, 24].map(w => (
                    <button 
                      key={w} 
                      onClick={() => setSelectedWarranties(prev => prev.includes(w) ? prev.filter(x => x !== w) : [...prev, w])} 
                      className={`text-left py-1 text-xs font-bold uppercase tracking-widest ${selectedWarranties.includes(w) ? 'text-black' : 'text-gray-400 hover-orange'}`}
                    >
                      {w} Months
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Product Grid */}
            <div className="lg:col-span-9">
              {paginatedProducts.length > 0 ? (
                <>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12">
                    {paginatedProducts.map(p => (
                      <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} onClick={onProductClick} />
                    ))}
                  </div>

                  {/* Enhanced Pagination Controls */}
                  {totalPages > 1 && (
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-6 mt-12 pt-8 border-t border-gray-100">
                      <div className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                        Showing {resultStart}–{resultEnd} of {filteredProducts.length} items
                      </div>
                      
                      <div className="flex items-center gap-1">
                        <button 
                          onClick={() => handlePageChange(currentPage - 1)}
                          disabled={currentPage === 1}
                          className="w-10 h-10 flex items-center justify-center border border-gray-100 disabled:opacity-20 hover:border-black transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7"></path></svg>
                        </button>
                        
                        <div className="flex gap-1">
                          {getPageNumbers().map((pageNum, idx) => (
                            pageNum === '...' ? (
                              <span key={`ellipsis-${idx}`} className="w-10 h-10 flex items-center justify-center text-gray-300 font-bold">...</span>
                            ) : (
                              <button
                                key={`page-${pageNum}`}
                                onClick={() => handlePageChange(pageNum as number)}
                                className={`w-10 h-10 flex items-center justify-center text-xs font-black border transition-all ${currentPage === pageNum ? 'bg-brand-teal text-white border-brand-teal' : 'bg-white text-gray-400 border-gray-100 hover:border-[color:var(--mob-orange)]'}`}
                              >
                                {pageNum}
                              </button>
                            )
                          ))}
                        </div>

                        <button 
                          onClick={() => handlePageChange(currentPage + 1)}
                          disabled={currentPage === totalPages}
                          className="w-10 h-10 flex items-center justify-center border border-gray-100 disabled:opacity-20 hover:border-black transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7"></path></svg>
                        </button>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="py-32 text-center border-2 border-dashed border-gray-100">
                  <p className="text-gray-400 font-black uppercase tracking-widest text-xs mb-6">No matching tech found</p>
                  <button onClick={clearAllFilters} className="btn-brand px-8 py-3 font-bold uppercase tracking-widest text-xs">Reset All Filters</button>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ShopPage;
