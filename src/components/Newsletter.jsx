import { motion } from "framer-motion";

function Newsletter() {
  return (
    <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-black text-white rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold font-comfortaa mb-4">
            Join our weekly newsletter
          </h2>
          <p className="text-gray-400 text-lg">
            Stay up to date with the latest news, announcements, and articles.
          </p>
        </div>

        <div className="w-full md:w-1/2 flex flex-col sm:flex-row gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-400 px-6 py-4 rounded-full focus:outline-none focus:border-white transition-colors"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-black px-8 py-4 rounded-full font-bold whitespace-nowrap hover:bg-gray-100 transition-colors shadow-lg"
          >
            Subscribe
          </motion.button>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;