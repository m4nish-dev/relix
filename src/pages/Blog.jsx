import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import Navbar from "../components/Navbar";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

import hero1 from "../assets/images/hero1.jpg";
import hero2 from "../assets/images/hero2.jpg";
import hero3 from "../assets/images/hero3.jpg";
import hero4 from "../assets/images/hero4.jpg";

function Blog() {
  const posts = [
    { title: "5 Minimalist Trends for 2025", date: "Oct 12, 2025", image: hero2 },
    { title: "Lighting Tips for Cozy Homes", date: "Oct 05, 2025", image: hero3 },
    { title: "Choosing the Right Sofa", date: "Sep 28, 2025", image: hero4 }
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
            Design Insights
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold font-comfortaa text-gray-900 mb-6"
          >
            Design & Lifestyle Blog
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed"
          >
            Explore our latest articles, trends, and inspiration to help you create a space you love.
          </motion.p>
        </div>

        {/* Featured Post */}
        <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm flex flex-col lg:flex-row group cursor-pointer mb-12">
          <div className="w-full lg:w-1/2 h-80 lg:h-auto overflow-hidden">
            <img src={hero1} alt="Featured" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div className="w-full lg:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
            <span className="text-sm font-bold tracking-widest text-gray-500 uppercase mb-4 flex items-center gap-2">
              <Clock size={16} /> Oct 15, 2025
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold font-comfortaa text-gray-900 mb-6 group-hover:text-black transition-colors">
              The Ultimate Guide to Modern Minimalist Interiors
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Discover how to create a calm, uncluttered space that remains warm and inviting. We explore the key principles of modern minimalism.
            </p>
            <button className="flex items-center gap-2 font-bold text-gray-900 hover:text-gray-600 transition-colors self-start border-b-2 border-black pb-1">
              Read Article <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Post Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm group cursor-pointer flex flex-col"
            >
              <div className="h-60 overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-8 flex flex-col flex-1">
                <span className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-3 flex items-center gap-2">
                  <Clock size={14} /> {post.date}
                </span>
                <h3 className="text-2xl font-bold font-comfortaa text-gray-900 mb-4 group-hover:text-black transition-colors">{post.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-8 flex-1">
                  Discover practical ideas and professional insights that help create beautiful interiors.
                </p>
                <button className="flex items-center gap-2 font-medium text-gray-900 hover:text-gray-600 transition-colors">
                  Read More <ArrowRight size={18} />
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

export default Blog;