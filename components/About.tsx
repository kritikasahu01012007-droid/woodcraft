import React from 'react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#EBEAE5]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="lg:w-1/2">
             <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className="relative rounded-3xl overflow-hidden aspect-[4/5] lg:aspect-square"
             >
               <img 
                 src="https://images.unsplash.com/photo-1622021142947-da7dedc7c39a?q=80&w=1200&auto=format&fit=crop" 
                 alt="Craftsman working on wood" 
                 className="w-full h-full object-cover"
               />
               <div className="absolute inset-0 bg-black/10"></div>
             </motion.div>
          </div>

          <div className="lg:w-1/2 space-y-8">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-wood-accent font-semibold tracking-wider uppercase text-sm"
            >
              Who We Are
            </motion.span>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold leading-tight"
            >
              Crafting stories through natural wood.
            </motion.h2>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-6 text-gray-600 text-lg leading-relaxed"
            >
              <p>
                At Woodcraft, we believe that furniture is more than just functional objects; it is an expression of art and a connection to nature. Our journey began with a simple passion for the raw beauty of timber and the desire to bring that warmth into modern homes.
              </p>
              <p>
                Every piece in our collection is meticulously handcrafted by skilled artisans who understand the unique grain and character of each wood type. We prioritize sustainability, sourcing materials responsibly to ensure that our creations stand the test of time without compromising the environment.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-2 gap-8 pt-4"
            >
              <div>
                <h4 className="text-3xl font-bold mb-1">100%</h4>
                <p className="text-sm text-gray-500">Natural Materials</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold mb-1">15+</h4>
                <p className="text-sm text-gray-500">Years of Experience</p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};