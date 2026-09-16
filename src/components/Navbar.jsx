import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Navbar() {
  return (
    <nav className="flex justify-between items-center py-6 px-8 md:px-16 w-full max-w-7xl mx-auto z-50 bg-white/90 backdrop-blur-md sticky top-0">
      <div className="flex items-center gap-8">
        <Link to="/">
          <motion.h1 
            whileTap={{ scale: 0.9 }} 
            className="text-2xl md:text-3xl font-bold font-comfortaa text-gray-900"
          >
            Relix
          </motion.h1>
        </Link>
        <ul className="hidden lg:flex items-center gap-6">
          <li>
            <Link to="/">
              <motion.span whileTap={{ scale: 0.9 }} className="font-medium text-gray-600 hover:text-black cursor-pointer transition-colors">
                Home
              </motion.span>
            </Link>
          </li>
          <li>
            <Link to="/about">
              <motion.span whileTap={{ scale: 0.9 }} className="font-medium text-gray-600 hover:text-black cursor-pointer transition-colors">
                About
              </motion.span>
            </Link>
          </li>
          <li>
            <Link to="/catalogue">
              <motion.span whileTap={{ scale: 0.9 }} className="font-medium text-gray-600 hover:text-black cursor-pointer transition-colors">
                Catalogue
              </motion.span>
            </Link>
          </li>
          <li>
            <Link to="/services">
              <motion.span whileTap={{ scale: 0.9 }} className="font-medium text-gray-600 hover:text-black cursor-pointer transition-colors">
                Services
              </motion.span>
            </Link>
          </li>
          <li>
            <Link to="/blog">
              <motion.span whileTap={{ scale: 0.9 }} className="font-medium text-gray-600 hover:text-black cursor-pointer transition-colors">
                Blog
              </motion.span>
            </Link>
          </li>
          <li>
            <Link to="/faq">
              <motion.span whileTap={{ scale: 0.9 }} className="font-medium text-gray-600 hover:text-black cursor-pointer transition-colors">
                FAQ
              </motion.span>
            </Link>
          </li>
        </ul>
      </div>

      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-black text-white px-6 py-2.5 rounded-full font-medium hover:bg-gray-800 transition-colors"
      >
        Contact
      </motion.button>
    </nav>
  );
}

export default Navbar;