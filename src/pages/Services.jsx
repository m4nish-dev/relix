import { motion } from "framer-motion";
import { Lightbulb, Sofa, TreeDeciduous, Paintbrush, Hammer, Building2 } from "lucide-react";
import Navbar from "../components/Navbar";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

function Services() {
  const services = [
    { icon: <Lightbulb size={24} />, title: "Lighting Design", desc: "Achieve the perfect balance of ambient, task and accent lighting for a functional atmosphere." },
    { icon: <Sofa size={24} />, title: "Interior Design", desc: "From concept to completion, we oversee every detail to bring your vision to life efficiently." },
    { icon: <TreeDeciduous size={24} />, title: "Outdoor Design", desc: "Celebrate the changing seasons with our seasonal outdoor decor services." },
    { icon: <Paintbrush size={24} />, title: "Color Consultation", desc: "Expert advice on color palettes that evoke the right mood and enhance your space." },
    { icon: <Hammer size={24} />, title: "Custom Furniture", desc: "Bespoke furniture pieces designed and crafted to perfectly fit your style and space." },
    { icon: <Building2 size={24} />, title: "Commercial Spaces", desc: "Functional and inspiring designs for offices, retail stores, and hospitality venues." }
  ];

  return (
    <div className="bg-[#FAFAFA] min-h-screen font-sans text-gray-900">
      <Navbar />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold font-comfortaa text-gray-900 mb-6"
          >
            Our Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed"
          >
            Comprehensive interior design solutions tailored to your unique lifestyle and preferences. We manage every aspect of the project.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ y: -5 }} 
              className={`p-8 rounded-3xl border border-gray-100 shadow-sm ${index === 1 ? 'bg-black text-white' : 'bg-white'}`}
            >
              <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-6 ${index === 1 ? 'bg-gray-800' : 'bg-gray-50 text-black shadow-sm'}`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className={`${index === 1 ? 'text-gray-300' : 'text-gray-600'} leading-relaxed`}>
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <Newsletter />
      <Footer />
    </div>
  );
}

export default Services;