
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Mail, Phone } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-full bg-blue-900/5 -skew-y-6 transform translate-y-12" />
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              Leading the Way in <br />
              <span className="serif italic">Wholesale Excellence</span>
            </h2>
            <p className="text-gray-400 mb-8 leading-relaxed text-lg">
              United Perfumes distributes fragrances around the world for a variety of fashion brands, celebrities and lifestyles. Based in Miramar, Florida, our mission is to deliver authentic luxury to a loyal, diverse global clientele.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="p-6 glass rounded-2xl">
                <MapPin className="text-blue-400 mb-4" size={24} />
                <h4 className="font-bold mb-2">Visit Our Office</h4>
                <p className="text-sm text-gray-500">10133 USA Today Way,<br />Miramar, FL 33025</p>
              </div>
              <div className="p-6 glass rounded-2xl">
                <Clock className="text-blue-400 mb-4" size={24} />
                <h4 className="font-bold mb-2">Business Hours</h4>
                <p className="text-sm text-gray-500">Mon - Fri: 10AM - 5PM<br />Weekends: Closed</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-[3rem] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1574634534894-89d7576c8259?auto=format&fit=crop&q=80&w=1000" 
                alt="Our Facility" 
                className="w-full h-full object-cover grayscale brightness-50"
              />
              <div className="absolute inset-0 bg-blue-600/10 mix-blend-overlay" />
            </div>
            
            <div className="absolute -bottom-8 -left-8 bg-blue-600 p-8 rounded-3xl shadow-2xl max-w-xs">
              <p className="text-white font-bold text-xl mb-2 italic serif">"We Ship International"</p>
              <p className="text-blue-100 text-sm">Direct worldwide shipping from our South Florida facility to your doorstep.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
