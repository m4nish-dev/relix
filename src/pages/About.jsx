import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

import hero1 from "../assets/images/hero1.jpg";
import hero2 from "../assets/images/hero2.jpg";
import hero3 from "../assets/images/hero3.jpg";
import hero4 from "../assets/images/hero4.jpg";

function About() {
  return (
    <div className="bg-[#FAFAFA] min-h-screen font-sans text-gray-900">
      <Navbar />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm font-bold tracking-widest text-gray-500 uppercase mb-4 block"
        >
          About Us
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold font-comfortaa text-gray-900 max-w-4xl mx-auto leading-tight mb-6"
        >
          We design spaces that inspire and elevate your lifestyle.
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed mb-16"
        >
          At Relix, we believe that interior design is more than just aesthetics—it's about creating environments that enhance the way you live, work, and relax.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }} className="rounded-3xl overflow-hidden h-64 md:h-80">
            <img src={hero1} alt="About" className="w-full h-full object-cover" />
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }} className="rounded-3xl overflow-hidden h-64 md:h-80 lg:mt-8">
            <img src={hero2} alt="About" className="w-full h-full object-cover" />
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 }} className="rounded-3xl overflow-hidden h-64 md:h-80 lg:-mt-8">
            <img src={hero3} alt="About" className="w-full h-full object-cover" />
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6 }} className="rounded-3xl overflow-hidden h-64 md:h-80">
            <img src={hero4} alt="About" className="w-full h-full object-cover" />
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold font-comfortaa mb-6">Our Philosophy</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Our philosophy is rooted in the belief that every space has a story to tell. We approach each project with a fresh perspective, combining our expertise in design principles with a deep understanding of our clients' unique needs and aspirations.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                By focusing on the perfect balance of form and function, we create interiors that are not only visually stunning but also highly practical and comfortable.
              </p>
            </div>
            <div className="w-full md:w-1/2 bg-gray-50 p-12 rounded-3xl border border-gray-100">
               <h3 className="text-2xl font-bold font-comfortaa mb-8">Our Core Values</h3>
               <ul className="space-y-6">
                 <li>
                   <h4 className="font-bold text-gray-900 mb-1">Innovation</h4>
                   <p className="text-gray-600">Pushing the boundaries of design to deliver unique solutions.</p>
                 </li>
                 <li>
                   <h4 className="font-bold text-gray-900 mb-1">Quality</h4>
                   <p className="text-gray-600">Uncompromising commitment to craftsmanship and materials.</p>
                 </li>
                 <li>
                   <h4 className="font-bold text-gray-900 mb-1">Collaboration</h4>
                   <p className="text-gray-600">Working closely with clients to bring their vision to life.</p>
                 </li>
               </ul>
            </div>
          </div>
        </div>
      </section>

      <Newsletter />
      <Footer />
    </div>
  );
}

export default About;