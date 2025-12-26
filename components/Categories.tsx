
import React from 'react';
import { motion } from 'framer-motion';

const Categories: React.FC = () => {
  const categories = [
    {
      title: "For Men",
      image: "https://images.unsplash.com/photo-1592914610354-fd354ea45e48?auto=format&fit=crop&q=80&w=800",
      count: "1,200+ Products",
      desc: "Bold & sophisticated scents"
    },
    {
      title: "For Women",
      image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800",
      count: "1,500+ Products",
      desc: "Elegant & floral essentials"
    },
    {
      title: "Gift Sets",
      image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=800",
      count: "400+ Products",
      desc: "Perfectly curated collections"
    }
  ];

  return (
    <section id="categories" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Shop by <span className="serif italic">Category</span>
          </motion.h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="relative group overflow-hidden rounded-[2rem] aspect-[4/5] cursor-pointer"
            >
              <img 
                src={cat.image} 
                alt={cat.title} 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end transform transition-transform duration-500 group-hover:-translate-y-2">
                <span className="text-blue-400 text-xs font-bold tracking-[0.3em] uppercase mb-2">Exclusive</span>
                <h3 className="text-3xl font-bold mb-2">{cat.title}</h3>
                <p className="text-gray-300 text-sm mb-6">{cat.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">{cat.count}</span>
                  <motion.div 
                    whileHover={{ x: 5 }}
                    className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md group-hover:bg-blue-600 transition-colors"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
