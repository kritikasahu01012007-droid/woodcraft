import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/Button';
import { ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col pt-32 pb-20 overflow-hidden bg-[#EBEAE5]">
      {/* Background Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/noise.png')] pointer-events-none z-0"></div>

      <div className="container mx-auto px-6 md:px-12 flex-1 flex flex-col justify-center relative z-10">
        
        {/* Layer 1: Massive Typography (Background) */}
        <div className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none select-none z-0">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="text-[22vw] leading-none font-extrabold tracking-tighter text-[#1a1a1a] opacity-5 mix-blend-multiply whitespace-nowrap"
          >
            WOODCRAFT
          </motion.h1>
        </div>

        {/* Layer 2: Main Product Image (Foreground) */}
        <motion.div 
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-4xl mx-auto aspect-square md:aspect-[16/10] flex items-center justify-center -mt-12 md:-mt-20"
        >
          <img 
            src="https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=1600&auto=format&fit=crop" 
            alt="Bespoke Chair" 
            className="w-full h-full object-contain drop-shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] hover:scale-105 transition-transform duration-1000 ease-out"
          />
        </motion.div>

        {/* Layer 3: Floating UI Elements (Interactive) */}
        
        {/* Left: Mission Statement */}
        <div className="absolute top-[60%] -translate-y-1/2 left-0 md:left-12 max-w-md z-20 hidden md:block">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="bg-white/40 backdrop-blur-md p-8 rounded-3xl border border-white/20 shadow-sm"
          >
            <h3 className="text-xl font-bold mb-3">Redefining Comfort</h3>
            <p className="text-lg text-gray-800 leading-relaxed mb-8">
              Our mission is to deliver bespoke furniture purely made from natural wood. Minimalist design meets modern creativity.
            </p>
            <a href="#collection" onClick={(e) => { e.preventDefault(); document.getElementById('collection')?.scrollIntoView({behavior: 'smooth'}) }}>
              <Button className="w-full justify-center text-lg py-3">Explore Collection</Button>
            </a>
          </motion.div>
        </div>

        {/* Right: Collection Preview Card */}
        <div className="absolute top-[60%] -translate-y-1/2 right-0 md:right-12 z-20 hidden md:block">
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="w-72"
          >
            <a href="#collection" onClick={(e) => { e.preventDefault(); document.getElementById('collection')?.scrollIntoView({behavior: 'smooth'}) }} className="block group">
              <div className="bg-white rounded-[2rem] p-4 shadow-xl transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-4">
                   <img src="https://images.unsplash.com/photo-1517705008128-361805f42e86?q=80&w=600&auto=format&fit=crop" alt="Collection" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                   <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>
                   <div className="absolute bottom-4 right-4 bg-white rounded-full p-2">
                     <ArrowDown className="rotate-[-45deg]" size={20} />
                   </div>
                </div>
                <div className="text-center pb-2">
                  <span className="text-xl font-bold block">New Arrivals</span>
                  <span className="text-sm text-gray-500">View 40+ Items</span>
                </div>
              </div>
            </a>
          </motion.div>
        </div>

        {/* Mobile Layout: Stacked Content */}
        <div className="md:hidden flex flex-col items-center gap-8 mt-4 z-20 px-4">
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.5 }}
             className="text-center bg-white/50 backdrop-blur-sm p-6 rounded-3xl"
           >
             <p className="text-lg font-medium opacity-90 mb-6 leading-relaxed">
              Bespoke furniture purely made from natural wood. Minimalist design meets modern creativity.
             </p>
             <a href="#collection" onClick={(e) => { e.preventDefault(); document.getElementById('collection')?.scrollIntoView({behavior: 'smooth'}) }} className="block">
              <Button className="w-full justify-center py-4 text-lg">Shop Collection</Button>
             </a>
           </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-widest text-gray-500">Scroll</span>
          <div className="w-[1px] h-12 bg-gray-300 relative overflow-hidden">
            <motion.div 
              animate={{ y: [0, 48, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="absolute top-0 left-0 w-full h-1/2 bg-black"
            ></motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};