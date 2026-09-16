import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        className="w-full py-6 flex justify-between items-center text-left focus:outline-none group"
        onClick={() => setOpen(!open)}
      >
        <h4 className={`text-lg md:text-xl font-bold font-comfortaa transition-colors ${open ? 'text-black' : 'text-gray-900 group-hover:text-black'}`}>
          {question}
        </h4>
        <motion.div 
          animate={{ rotate: open ? 180 : 0 }} 
          transition={{ duration: 0.2 }}
          className={`flex-shrink-0 ml-4 ${open ? 'text-black' : 'text-gray-400 group-hover:text-black'}`}
        >
          <ChevronDown size={24} />
        </motion.div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pb-6 pr-12 text-gray-600 leading-relaxed text-lg">
              <p>{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default FAQItem;