
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, ChevronDown, ShoppingBag, Globe, MapPin, 
  Clock, Truck, ShieldCheck, Sparkles, Search, Send, Sun, Moon
} from 'lucide-react';
import { NAV_ITEMS, TOP_BAR_TEXT, BRANDS, TYPES } from './constants';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import About from './components/About';
import BrandsSection from './components/BrandsSection';
import Footer from './components/Footer';
import Assistant from './components/Assistant';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      document.body.className = 'dark bg-black text-white';
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
      document.body.className = 'light bg-white text-black';
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="relative min-h-screen transition-colors duration-500 selection:bg-blue-500 selection:text-white">
      {/* Top Banner */}
      <div className="bg-blue-900/40 dark:bg-blue-900/40 border-b border-blue-800/30 py-2 px-4 text-center overflow-hidden">
        <motion.p 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs md:text-sm font-medium tracking-widest text-blue-200 dark:text-blue-200 uppercase"
        >
          {TOP_BAR_TEXT}
        </motion.p>
      </div>

      <Navbar isScrolled={isScrolled} theme={theme} onToggleTheme={toggleTheme} />
      
      <main>
        <Hero />
        
        <section className="py-20 bg-gradient-to-b from-transparent via-blue-950/10 dark:via-blue-950/20 to-transparent">
          <div className="max-w-7xl mx-auto px-4">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              <div className="p-8 glass rounded-2xl flex flex-col items-center text-center group hover:bg-blue-900/10 transition-colors">
                <div className="w-16 h-16 bg-blue-900/30 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Globe className="text-blue-400 w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">Global Distribution</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">United Perfumes distributes fragrances around the world for a variety of fashion brands and celebrities.</p>
              </div>
              <div className="p-8 glass rounded-2xl flex flex-col items-center text-center group hover:bg-blue-900/10 transition-colors">
                <div className="w-16 h-16 bg-blue-900/30 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <ShieldCheck className="text-blue-400 w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">100% Authentic</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">Our mission is to distribute fragrances of recognized brands that attract a loyal and diverse clientele.</p>
              </div>
              <div className="p-8 glass rounded-2xl flex flex-col items-center text-center group hover:bg-blue-900/10 transition-colors">
                <div className="w-16 h-16 bg-blue-900/30 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Truck className="text-blue-400 w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">Direct Shipping</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">We ship to most countries direct from our South Florida facility in Miramar.</p>
              </div>
            </motion.div>
          </div>
        </section>

        <Categories />
        <BrandsSection brands={BRANDS} />
        <About />
      </main>

      <Footer />
      
      {/* Interactive AI Assistant */}
      <Assistant theme={theme} />
    </div>
  );
};

export default App;
