import { motion } from "framer-motion";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="relative bg-[url('https://images.unsplash.com/photo-1505693416388-ac5ce068fe85')] bg-cover bg-center py-20 px-4 md:px-8 mt-20">
      <div className="absolute inset-0 bg-black/40"></div>
      
      <div className="relative z-10 bg-white/95 backdrop-blur-lg rounded-2xl p-8 md:p-12 max-w-7xl mx-auto shadow-2xl">
        <div className="flex flex-col lg:flex-row gap-12 pb-12 border-b border-gray-200">
          
          <div className="w-full lg:w-2/6">
            <h2 className="text-3xl font-bold font-comfortaa text-gray-900 mb-4">Relix</h2>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              Transforming spaces with elegance and functionality. Explore our services, get inspired by our blog, and connect with us to create your dream interiors.
            </p>
          </div>

          <div className="w-full lg:w-4/6 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Services</h4>
              <ul className="space-y-3">
                {["Interior Design", "Custom Furniture", "3D Visualization", "Space Planning", "Project Management"].map(item => (
                  <li key={item}>
                    <span className="text-gray-500 hover:text-black cursor-pointer text-sm transition-colors">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
              <ul className="space-y-3">
                {["About Us", "Portfolio", "Testimonials", "Careers", "Contact"].map(item => (
                  <li key={item}>
                    <span className="text-gray-500 hover:text-black cursor-pointer text-sm transition-colors">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Resources</h4>
              <ul className="space-y-3">
                {["Blog", "Design Trends", "FAQs", "Support"].map(item => (
                  <li key={item}>
                    <span className="text-gray-500 hover:text-black cursor-pointer text-sm transition-colors">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Social</h4>
              <div className="flex gap-4">
                <motion.a whileHover={{ scale: 1.1 }} href="#" className="text-gray-400 hover:text-black transition-colors">
                  <FaInstagram size={20} />
                </motion.a>
                <motion.a whileHover={{ scale: 1.1 }} href="#" className="text-gray-400 hover:text-black transition-colors">
                  <FaTwitter size={20} />
                </motion.a>
                <motion.a whileHover={{ scale: 1.1 }} href="#" className="text-gray-400 hover:text-black transition-colors">
                  <FaFacebook size={20} />
                </motion.a>
                <motion.a whileHover={{ scale: 1.1 }} href="#" className="text-gray-400 hover:text-black transition-colors">
                  <FaLinkedin size={20} />
                </motion.a>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>©2025 Relix. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <span className="hover:text-black cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-black cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;