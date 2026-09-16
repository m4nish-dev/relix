import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";
import { ArrowRight } from "lucide-react";

import hero1 from "../assets/images/hero1.jpg";
import hero2 from "../assets/images/hero2.jpg";
import hero3 from "../assets/images/hero3.jpg";
import hero4 from "../assets/images/hero4.jpg";
import hero5 from "../assets/images/hero5.jpg";

function Catalogue() {
  const products = [
    { name: "Modern Luxury Sofa", price: "₹49,999", image: hero1 },
    { name: "Premium Lounge Chair", price: "₹22,999", image: hero2 },
    { name: "Designer Dining Set", price: "₹65,999", image: hero3 },
    { name: "Minimalist Bedroom Suite", price: "₹89,999", image: hero4 },
    { name: "Elegant Lighting Collection", price: "₹15,999", image: hero5 },
    { name: "Luxury Coffee Table", price: "₹18,999", image: hero1 },
  ];

  return (
    <div className="bg-[#FAFAFA] min-h-screen font-sans text-gray-900">
      <Navbar />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-bold tracking-widest text-gray-500 uppercase mb-4 block"
          >
            Catalogue
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold font-comfortaa text-gray-900 mb-6"
          >
            Luxury Furniture Collection
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed mb-10"
          >
            Discover premium furniture and interior pieces curated for modern luxury living.
          </motion.p>
          
          <div className="flex flex-wrap justify-center gap-4">
            {["All", "Living Room", "Bedroom", "Dining", "Lighting"].map((filter, index) => (
              <button 
                key={index} 
                className={`px-6 py-2.5 rounded-full font-medium transition-colors ${index === 0 ? 'bg-black text-white' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'}`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm group cursor-pointer"
            >
              <div className="h-64 overflow-hidden relative">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold font-comfortaa text-gray-900 mb-2 group-hover:text-black transition-colors">{product.name}</h3>
                <p className="text-lg font-bold text-gray-600 mb-6">{product.price}</p>
                <button className="flex items-center gap-2 font-medium text-gray-900 hover:text-gray-600 transition-colors">
                  View Collection <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <Newsletter />
      <Footer />
    </div>
  );
}

export default Catalogue;