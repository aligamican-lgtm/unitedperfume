
import React from 'react';
import { motion } from 'framer-motion';

const BrandsSection: React.FC<{ brands: string[] }> = ({ brands }) => {
  // Triple the brands for a smooth infinite scroll effect
  const displayBrands = [...brands, ...brands, ...brands];

  return (
    <section id="brands" className="py-24 border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-12">
        <h2 className="text-sm font-bold tracking-[0.5em] text-center text-blue-500 uppercase">Our Brands Gallery</h2>
      </div>
      
      <div className="flex gap-12 items-center">
        <motion.div
          animate={{ x: [0, -2000] }}
          transition={{ 
            duration: 60, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="flex gap-16 whitespace-nowrap"
        >
          {displayBrands.map((brand, i) => (
            <span 
              key={`${brand}-${i}`} 
              className="text-3xl md:text-5xl font-bold text-white/20 hover:text-blue-400 transition-colors cursor-default serif uppercase italic tracking-wider"
            >
              {brand}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BrandsSection;
