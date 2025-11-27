import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Product } from '../types';

// Updated to use numeric prices for type consistency
const products: Partial<Product>[] = [
  { name: 'La chaise', price: 24900, image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=800&auto=format&fit=crop' },
  { name: 'Wooden sideboard', price: 68500, image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=800&auto=format&fit=crop' },
  { name: 'Modern chair', price: 32000, image: 'https://images.unsplash.com/photo-1503602642458-2321114458ad?q=80&w=800&auto=format&fit=crop' },
];

export const Featured: React.FC = () => {
  return (
    <section className="py-24 bg-[#EBEAE5] border-t border-black/5">
      <div className="container mx-auto px-6 md:px-12">
        <h2 className="text-4xl md:text-5xl font-bold mb-16">Featured Products</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <div key={idx} className="group cursor-pointer">
              <div className="relative aspect-[4/5] bg-white rounded-3xl overflow-hidden mb-6 shadow-sm group-hover:shadow-md transition-shadow">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover mix-blend-normal opacity-100 group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0">
                  <ArrowUpRight size={20} />
                </div>
              </div>
              <div className="flex justify-between items-center px-2">
                <h3 className="text-xl font-bold">{product.name}</h3>
                <span className="text-sm font-medium bg-black text-white px-3 py-1 rounded-full">
                  ₹{product.price?.toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};