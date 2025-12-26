
import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin, Send } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-black/5 dark:bg-black pt-24 pb-12 border-t border-black/5 dark:border-white/5 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">U</span>
              </div>
              <span className="text-xl font-bold serif uppercase tracking-widest">United Perfumes</span>
            </div>
            <p className="text-gray-600 dark:text-gray-500 text-sm leading-relaxed">
              Wholesale Original Perfume Distributors based in Miramar, Florida. Providing authentic global scents since 1990.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors"><Facebook size={18}/></a>
              <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors"><Instagram size={18}/></a>
              <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors"><Twitter size={18}/></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-blue-500">Quick Links</h4>
            <ul className="space-y-4 text-sm text-gray-600 dark:text-gray-500">
              <li><a href="#" className="hover:text-blue-500 transition-colors">Shop All Brands</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Gift Sets</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Wholesale Inquiry</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Shipping Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-blue-500">Headquarters</h4>
            <ul className="space-y-4 text-sm text-gray-600 dark:text-gray-500">
              <li>10133 USA Today Way,<br />Miramar, FL 33025, USA</li>
              <li>Monday - Friday<br />10:00 AM - 5:00 PM</li>
              <li>Phone: +1 (954) 555-0123</li>
              <li>Email: info@unitedperfumes.com</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-blue-500">Newsletter</h4>
            <p className="text-sm text-gray-600 dark:text-gray-500 mb-4">Subscribe to receive wholesale price lists and inventory updates.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-lg px-4 py-2 text-sm flex-1 focus:outline-none focus:border-blue-500"
              />
              <button className="bg-blue-600 p-2 rounded-lg hover:bg-blue-500 transition-colors text-white">
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-black/5 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-400 dark:text-gray-600 uppercase tracking-widest font-medium">
          <p>© 2024 United Perfumes. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-blue-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-500 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-blue-500 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
