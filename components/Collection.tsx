import React, { useState } from 'react';
import { Button } from './ui/Button';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { OrderModal } from './OrderModal';
import { Product } from '../types';
import { products } from '../data';

export const Collection: React.FC = () => {
  const [visibleCount, setVisibleCount] = useState(12);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <section id="collection" className="bg-wood-dark text-white py-20 md:py-32">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/3"
          >
            <div className="rounded-[2.5rem] overflow-hidden h-[400px] lg:h-[600px] relative">
              <img 
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1000&auto=format&fit=crop" 
                alt="Interior Collection" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <div className="lg:w-2/3 flex flex-col justify-center">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-bold tracking-tight mb-8"
            >
              collection
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 max-w-xl text-lg mb-12"
            >
              Discover our extensive range of bespoke furniture. We have curated over 40 unique pieces crafted to bring warmth and modern elegance to your home. Calculate shipping instantly and place your order directly via WhatsApp.
            </motion.p>
            <div className="flex flex-wrap gap-4">
               <div className="bg-white/10 px-4 py-2 rounded-full text-sm">40+ Unique Items</div>
               <div className="bg-white/10 px-4 py-2 rounded-full text-sm">Instant Quotes</div>
               <div className="bg-white/10 px-4 py-2 rounded-full text-sm">Pan-India Delivery</div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="space-y-12">
          {/* Responsive Grid: 1 column mobile, 2 columns tablet, 4 columns desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {products.slice(0, visibleCount).map((product) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 }}
                className="group flex flex-col h-full"
              >
                <div className="relative aspect-[3/4] bg-white/5 rounded-2xl overflow-hidden mb-4">
                   <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100" 
                      loading="lazy"
                    />
                    
                    {/* Hover Overlay with Order Button */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                      <button 
                        onClick={() => setSelectedProduct(product)}
                        className="bg-[#25D366] text-white px-5 py-3 rounded-full flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 hover:bg-[#20bd5a] font-medium shadow-xl hover:shadow-2xl w-full justify-center"
                      >
                        <MessageCircle size={20} />
                        <span>Order Now</span>
                      </button>
                    </div>
                </div>
                
                <div className="flex justify-between items-start mt-auto">
                  <div>
                    <h3 className="text-lg font-semibold text-white/90 leading-tight">{product.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">{product.category}</p>
                  </div>
                  <span className="text-wood-accent font-medium">₹{product.price.toLocaleString()}</span>
                </div>
              </motion.div>
            ))}
          </div>
          
          {visibleCount < products.length && (
            <div className="flex flex-col items-center pt-16 gap-4">
              <p className="text-gray-500 text-sm">Showing {visibleCount} of {products.length} products</p>
              <Button variant="light" onClick={() => setVisibleCount(prev => Math.min(prev + 12, products.length))}>
                Load More Products
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Order Modal */}
      <OrderModal 
        isOpen={!!selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
        product={selectedProduct} 
      />
    </section>
  );
};