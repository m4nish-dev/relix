import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Lightbulb, Sofa, TreeDeciduous } from "lucide-react";
import Navbar from "../components/Navbar";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

import hero1 from "../assets/images/hero1.jpg";
import hero2 from "../assets/images/hero2.jpg";
import hero3 from "../assets/images/hero3.jpg";
import hero4 from "../assets/images/hero4.jpg";
import hero5 from "../assets/images/hero5.jpg";

function Home() {
  const [currentImage, setCurrentImage] = useState(0);
  const heroImages = [hero1, hero3, hero4, hero5];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-[#FAFAFA] min-h-screen font-sans text-gray-900">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative w-full max-w-[1440px] mx-auto pt-10 md:pt-20 pb-24 md:pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-[60%] md:w-[45%] h-[85%] bg-[#F2F0EA] rounded-bl-[4rem] -z-10 hidden md:block"></div>
        
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-12 gap-10 lg:gap-0 relative z-10 items-center lg:items-start">
          
          {/* Left Text Column */}
          <div className="w-full lg:col-span-5 flex flex-col justify-center lg:pr-8 xl:pr-12 pt-8 lg:pt-24 z-20">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-4 mb-8 md:mb-12"
            >
              <span className="w-12 h-[1px] bg-gray-400"></span>
              <span className="text-xs md:text-sm font-semibold tracking-[0.2em] text-gray-500 uppercase">Award Winning Studio</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8, ease: "easeOut" }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.5rem] font-serif font-medium text-gray-900 leading-[1.05] tracking-tight mb-8"
            >
              Inspired <br/><span className="italic text-gray-500 font-light">&</span> Living.
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
              className="text-base md:text-lg text-gray-500 max-w-md leading-[1.8] font-light mb-12"
            >
              Transform your spaces with elegance and functionality. We craft environments that elevate your daily life, marrying timeless design with modern sophistication.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex flex-wrap items-center gap-6 md:gap-10"
            >
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-[#1C2229] text-white px-8 md:px-10 py-4 md:py-4 rounded-full text-sm font-medium tracking-wide hover:bg-black transition-colors shadow-xl shadow-gray-900/10 flex items-center gap-3"
              >
                Start Project <ArrowRight size={16} />
              </motion.button>
              
              <button className="group flex items-center gap-3 text-sm font-medium text-gray-900 tracking-wide uppercase transition-colors hover:text-gray-500">
                <span className="relative overflow-hidden pb-1">
                  View Portfolio
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gray-900 transform origin-left group-hover:scale-x-0 transition-transform duration-300"></span>
                </span>
              </button>
            </motion.div>
          </div>

          {/* Right Image Column */}
          <div className="w-full lg:col-span-7 relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 1, ease: "easeOut" }}
              className="relative w-full h-[500px] md:h-[700px] xl:h-[800px] rounded-t-[10rem] rounded-b-3xl md:rounded-tl-[15rem] md:rounded-tr-none md:rounded-br-[15rem] md:rounded-bl-3xl overflow-hidden shadow-2xl bg-gray-200"
            >
              <AnimatePresence mode="popLayout">
                <motion.img 
                  key={currentImage}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                  src={heroImages[currentImage]} 
                  alt="Luxury Interior" 
                  className="absolute inset-0 w-full h-full object-cover" 
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 mix-blend-multiply z-10 pointer-events-none"></div>
              
              {/* Carousel Indicators */}
              <div className="absolute bottom-12 right-12 z-20 flex gap-3">
                {heroImages.map((_, idx) => (
                  <div key={idx} className="h-1 w-8 bg-white/30 rounded-full overflow-hidden">
                    {currentImage === idx && (
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 5, ease: "linear" }}
                        className="h-full bg-white"
                      />
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Floating Glass Stats Card */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="absolute -bottom-6 -left-4 md:bottom-12 md:-left-12 bg-white/85 backdrop-blur-xl border border-white/60 p-6 md:p-8 rounded-3xl shadow-2xl max-w-xs z-30"
            >
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 shadow-inner">
                   <img src={hero2} alt="Detail" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-3xl md:text-4xl font-serif text-gray-900 leading-none mb-1">82k<span className="text-gray-400 font-sans text-2xl">+</span></h3>
                  <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase">Projects Delivered</p>
                </div>
              </div>
            </motion.div>
          </div>
          
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold font-comfortaa text-gray-900 mb-12">Our Services</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div whileHover={{ y: -5 }} className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
              <div className="bg-white w-14 h-14 rounded-full flex items-center justify-center mb-6 shadow-sm text-black">
                <Lightbulb size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Lighting Design</h3>
              <p className="text-gray-600 leading-relaxed">
                Achieve the perfect balance of ambient, task and accent lighting for a functional atmosphere.
              </p>
            </motion.div>

            <motion.div whileHover={{ y: -5 }} className="bg-black text-white p-8 rounded-3xl shadow-lg">
              <div className="bg-gray-800 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <Sofa size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">Interior Design</h3>
              <p className="text-gray-300 leading-relaxed">
                From concept to completion, we oversee every detail to bring your vision to life efficiently.
              </p>
            </motion.div>

            <motion.div whileHover={{ y: -5 }} className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
              <div className="bg-white w-14 h-14 rounded-full flex items-center justify-center mb-6 shadow-sm text-black">
                <TreeDeciduous size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Outdoor Design</h3>
              <p className="text-gray-600 leading-relaxed">
                Celebrate the changing seasons with our seasonal outdoor decor services.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO SECTION */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-3xl md:text-5xl font-bold font-comfortaa text-gray-900 max-w-md">
            Explore Our Proudly Work
          </h2>
          <button className="hidden md:flex items-center gap-2 font-medium hover:text-gray-600 transition-colors">
            View All Projects <ArrowRight size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="flex flex-col gap-6">
            <div className="relative group rounded-3xl overflow-hidden h-[300px]">
              <img src={hero1} alt="Project" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div className="text-white flex justify-between w-full items-center">
                  <span className="font-semibold text-lg">Timeless Aesthetics</span>
                  <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm"><ArrowRight size={16} /></div>
                </div>
              </div>
            </div>
            <div className="relative group rounded-3xl overflow-hidden h-[450px]">
              <img src={hero2} alt="Project" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div className="text-white flex justify-between w-full items-center">
                  <span className="font-semibold text-lg">Curated Elegance</span>
                  <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm"><ArrowRight size={16} /></div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:mt-12">
            <div className="relative group rounded-3xl overflow-hidden h-[450px]">
              <img src={hero3} alt="Project" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div className="text-white flex justify-between w-full items-center">
                  <span className="font-semibold text-lg">Elevated Living</span>
                  <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm"><ArrowRight size={16} /></div>
                </div>
              </div>
            </div>
            <div className="relative group rounded-3xl overflow-hidden h-[300px]">
              <img src={hero4} alt="Project" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div className="text-white flex justify-between w-full items-center">
                  <span className="font-semibold text-lg">Designed to Inspire</span>
                  <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm"><ArrowRight size={16} /></div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6 md:hidden lg:flex">
            <div className="relative group rounded-3xl overflow-hidden h-[300px]">
              <img src={hero5} alt="Project" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div className="text-white flex justify-between w-full items-center">
                  <span className="font-semibold text-lg">Modern Harmony</span>
                  <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm"><ArrowRight size={16} /></div>
                </div>
              </div>
            </div>
            <div className="relative group rounded-3xl overflow-hidden h-[450px]">
              <img src={hero1} alt="Project" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div className="text-white flex justify-between w-full items-center">
                  <span className="font-semibold text-lg">Sophisticated Spaces</span>
                  <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm"><ArrowRight size={16} /></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="w-full md:w-1/3">
              <h2 className="text-3xl md:text-4xl font-bold font-comfortaa text-gray-900 leading-tight">
                What Our Customers<br/>Say
              </h2>
            </div>
            <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8">
              
              <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
                <p className="text-gray-600 italic mb-6 leading-relaxed">
                  "Absolutely love the transformation! The team truly understood my style and created a space that feels elegant yet cozy."
                </p>
                <div className="flex items-center gap-4">
                  <img src={hero1} alt="User" className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-gray-900">Aisha Sharma</h4>
                    <span className="text-sm text-gray-500">Mumbai, India</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
                <p className="text-gray-600 italic mb-6 leading-relaxed">
                  "Their creativity and attention to detail exceeded my expectations. The final result is simply stunning!"
                </p>
                <div className="flex items-center gap-4">
                  <img src={hero2} alt="User" className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-gray-900">Rohan Patel</h4>
                    <span className="text-sm text-gray-500">Delhi, India</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      <Newsletter />
      <Footer />
    </div>
  );
}

export default Home;