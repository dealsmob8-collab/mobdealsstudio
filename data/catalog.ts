
import { Product, Category, Testimonial } from '../types';

export const CATEGORIES: Category[] = [
  { id: 'phones', name: 'Smartphones', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=400&h=400&auto=format&fit=crop' },
  { id: 'laptops', name: 'Laptops', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=400&h=400&auto=format&fit=crop' },
  { id: 'audio', name: 'Audio & Sound', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400&h=400&auto=format&fit=crop' },
  { id: 'tablets', name: 'Tablets', image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=400&h=400&auto=format&fit=crop' },
  { id: 'watches', name: 'Smartwatches', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=400&h=400&auto=format&fit=crop' },
  { id: 'accessories', name: 'Accessories', image: 'https://images.unsplash.com/photo-1583394838336-318e80735c38?q=80&w=400&h=400&auto=format&fit=crop' },
];

const CATEGORY_IMAGES: Record<string, string[]> = {
  phones: [
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=700&h=700&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=700&h=700&auto=format&fit=crop'
  ],
  laptops: [
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=700&h=700&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=700&h=700&auto=format&fit=crop'
  ],
  audio: [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=700&h=700&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=700&h=700&auto=format&fit=crop'
  ],
  tablets: [
    'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=700&h=700&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=700&h=700&auto=format&fit=crop'
  ],
  watches: [
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=700&h=700&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=700&h=700&auto=format&fit=crop'
  ],
  accessories: [
    'https://images.unsplash.com/photo-1583394838336-318e80735c38?q=80&w=700&h=700&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1583394838336-318e80735c38?q=80&w=700&h=700&auto=format&fit=crop'
  ],
};

export const PRODUCTS: Product[] = Array.from({ length: 128 }).map((_, i) => {
  const isSale = i % 3 === 0;
  const originalPrice = 15000 + (i * 1200);
  const salePrice = isSale ? originalPrice * 0.82 : originalPrice;
  const brands = ['Samsung', 'Apple', 'HP', 'Dell', 'Sony', 'Xiaomi', 'Oppo', 'Google', 'Asus'];
  const cats = ['phones', 'laptops', 'audio', 'tablets', 'watches', 'accessories'];
  const conditions: ("NEW" | "REFURB" | "EX-UK")[] = ["NEW", "REFURB", "EX-UK"];
  
  const brand = brands[i % brands.length];
  const cat = cats[i % cats.length];
  const condition = conditions[i % 3];
  const categoryImages = CATEGORY_IMAGES[cat] || CATEGORY_IMAGES.accessories;

  return {
    id: `p-${i + 1}`,
    name: `${brand} ${cat.slice(0, -1).charAt(0).toUpperCase() + cat.slice(1, -1)} ${i % 2 === 0 ? 'Max' : 'Lite'} ${i + 101}`,
    slug: `product-${i + 1}`,
    sku: `SKU-${1000 + i}`,
    category: cat,
    subcategory: 'Premium Gear',
    brand: brand,
    condition: condition,
    warranty_months: (i % 3 === 0) ? 24 : (i % 2 === 0 ? 12 : 6),
    original_price_kes: originalPrice,
    sale_price_kes: Math.floor(salePrice),
    stock: i % 7 === 0 ? 2 : 18,
    badges: isSale ? ['FLASH SALE', 'HOT'] : (i % 5 === 0 ? ['BEST SELLER'] : ['NEW']),
    rating_avg: 4.2 + (Math.random() * 0.8),
    rating_count: 5 + Math.floor(Math.random() * 200),
    images: [
      categoryImages[i % categoryImages.length],
      categoryImages[(i + 1) % categoryImages.length],
    ],
    short_html: `<p>A premium ${brand} device optimized for the Kenyan market.</p>`,
    long_html: `<p>Detailed description for ${brand} ${cat}.</p>`,
    specs: {
      "Performance": "Verified",
      "Network": "4G/5G",
      "Reliability": "MobDeals Certified"
    }
  };
});

export const TESTIMONIALS: Testimonial[] = [
  { id: '1', name: 'John Kamau', location: 'Westlands, Nairobi', content: 'Delivered in exactly 90 minutes! Best service in Kenya.', rating: 5 },
  { id: '2', name: 'Sarah Njeri', location: 'Mombasa', content: 'Got my laptop next day in GPO. Packed very securely.', rating: 5 },
  { id: '3', name: 'Mike Otieno', location: 'Kisumu', content: 'Verified seller badge made me feel safe. Highly recommend.', rating: 4 },
];
