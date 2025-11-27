import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const studies = [
  { id: '01', title: 'Cozy corner with light wood tone', image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1000&auto=format&fit=crop' },
  { id: '02', title: 'Redesign of restaurant in Quebec', image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=1000&auto=format&fit=crop' },
  { id: '03', title: 'Dining table for a Japandi home', image: 'https://images.unsplash.com/photo-1604578762246-41134e37f9cc?q=80&w=1000&auto=format&fit=crop' },
  { id: '04', title: 'Japanese style living room', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1000&auto=format&fit=crop' },
];

export const CaseStudies: React.FC = () => {
  const [activeStudy, setActiveStudy] = useState(studies[0]);

  return (
    <section id="case-studies" className="py-24 bg-[#EBEAE5]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* List */}
          <div className="w-full lg:w-1/2 space-y-2">
            <h2 className="text-4xl md:text-5xl font-bold mb-12">Case Studies</h2>
            {studies.map((study) => (
              <div 
                key={study.id}
                onMouseEnter={() => setActiveStudy(study)}
                className="group cursor-pointer border-b border-black/10 py-6 flex items-center justify-between transition-all hover:pl-4"
              >
                <span className={`text-lg md:text-xl font-medium transition-colors ${activeStudy.id === study.id ? 'text-black' : 'text-gray-500'}`}>
                  {study.title}
                </span>
                <ArrowRight className={`transform transition-all ${activeStudy.id === study.id ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`} size={20} />
              </div>
            ))}
          </div>

          {/* Image Preview */}
          <div className="w-full lg:w-1/2 h-[400px] md:h-[500px] relative">
            <AnimatePresence mode='wait'>
              <motion.div
                key={activeStudy.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 rounded-3xl overflow-hidden shadow-xl"
              >
                <img 
                  src={activeStudy.image} 
                  alt={activeStudy.title} 
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};