
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Search, User, Sun, Moon } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

interface NavbarProps {
  isScrolled: boolean;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ isScrolled, theme, onToggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <nav className={`fixed top-12 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'top-0 py-2' : 'py-6'}`}>
      <div className={`max-w-7xl mx-auto px-4 md:px-8`}>
        <div className={`glass rounded-full px-6 py-3 flex items-center justify-between transition-all duration-500 ${isScrolled ? 'shadow-2xl shadow-blue-900/20 bg-black/80 dark:bg-black/80 light:bg-white/80' : 'bg-white/5 dark:bg-white/5 light:bg-black/5'}`}>
          
          <div className="flex items-center gap-2">
            <motion.div 
              whileHover={{ rotate: 15 }}
              className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-900 rounded-full flex items-center justify-center"
            >
              <span className="text-white font-bold text-xl">U</span>
            </motion.div>
            <div className="hidden sm:block">
              <span className="text-lg font-bold tracking-tighter serif uppercase block leading-none">United</span>
              <span className="text-[10px] tracking-widest text-blue-400 uppercase block">Perfumes</span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <div 
                key={item.label} 
                className="relative group py-2"
                onMouseEnter={() => item.dropdown && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a 
                  href={item.href} 
                  className="text-sm font-medium hover:text-blue-400 transition-colors flex items-center gap-1"
                >
                  {item.label}
                  {item.dropdown && <ChevronDown size={14} className="group-hover:rotate-180 transition-transform" />}
                </a>

                <AnimatePresence>
                  {activeDropdown === item.label && item.dropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-64 glass rounded-2xl overflow-hidden shadow-2xl z-50 p-4 bg-white/10 dark:bg-black/80 light:bg-white/90"
                    >
                      <div className="max-h-64 overflow-y-auto pr-2 custom-scrollbar grid grid-cols-1 gap-1">
                        {item.dropdown.map(subItem => (
                          <a 
                            key={subItem} 
                            href="#" 
                            className="text-xs text-gray-500 dark:text-gray-400 hover:text-blue-400 hover:bg-blue-600/10 px-3 py-2 rounded-lg transition-all"
                          >
                            {subItem}
                          </a>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <button 
              onClick={onToggleTheme}
              className="p-2 hover:bg-blue-900/30 rounded-full transition-all text-blue-500 flex items-center justify-center"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun size={20} className="animate-pulse" /> : <Moon size={20} className="animate-pulse" />}
            </button>
            
            <button className="p-2 hover:bg-blue-900/30 rounded-full transition-colors text-blue-400 hidden xs:block">
              <Search size={20} />
            </button>
            <button className="hidden sm:flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-500 rounded-full text-sm font-semibold transition-all shadow-lg shadow-blue-900/40 text-white">
              <User size={16} />
              <span>Portal</span>
            </button>
            <button 
              className="lg:hidden p-2 hover:bg-blue-900/30 rounded-full transition-colors"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-white dark:bg-black z-40 lg:hidden flex flex-col p-8 pt-24"
          >
            {NAV_ITEMS.map((item) => (
              <div key={item.label} className="py-4 border-b border-black/5 dark:border-white/5">
                <a 
                  href={item.href} 
                  className="text-2xl font-bold flex items-center justify-between"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              </div>
            ))}
            <div className="mt-auto">
              <button className="w-full py-4 bg-blue-600 rounded-xl font-bold text-lg mb-4 text-white">Partner Login</button>
              <div className="flex justify-between items-center px-2">
                <p className="text-gray-500 text-sm">International Wholesale</p>
                <button 
                  onClick={onToggleTheme}
                  className="flex items-center gap-2 text-blue-500 font-medium text-sm"
                >
                  {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                  {theme === 'dark' ? 'Light' : 'Dark'} Mode
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
