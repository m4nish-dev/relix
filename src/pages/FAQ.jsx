import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";
import FAQItem from "../components/FAQItem";

function FAQ() {
  const [activeTab, setActiveTab] = useState("general");

  const generalFaqs = [
    { question: "What makes your interior design services unique?", answer: "We combine aesthetics with functionality while tailoring every project to our client's lifestyle and vision." },
    { question: "Do you work on both residential and commercial projects?", answer: "Yes. We handle residential homes, apartments, offices, retail spaces and commercial interiors." },
    { question: "How do I get started with your interior design services?", answer: "Simply contact us and schedule a consultation where we discuss your goals and requirements." },
    { question: "What is your design process?", answer: "Consultation, planning, concept development, design presentation and project execution." },
    { question: "Do you work within a specific design style?", answer: "No. We customize every project according to the client's taste and needs." },
  ];

  const pricingFaqs = [
    { question: "How do you determine the cost of an interior design project?", answer: "Pricing depends on project size, scope, materials, furniture requirements and overall complexity." },
    { question: "Do you offer fixed-price packages or hourly rates?", answer: "Yes. Depending on the project, we offer both fixed-price packages and hourly consultations." },
    { question: "Are there any hidden costs in your pricing?", answer: "No. We provide transparent quotations and discuss all expected costs beforehand." },
  ];

  const serviceFaqs = [
    { question: "What types of interior design services do you offer?", answer: "We provide residential, commercial, renovation, furniture selection, space planning and styling services." },
    { question: "Can you work with my existing furniture and decor?", answer: "Yes. We can incorporate your existing furniture and decor into the new design." },
    { question: "Do you offer virtual or online interior design consultations?", answer: "Yes. We offer online consultations and virtual design services." },
  ];

  const currentFaqs = activeTab === "general" ? generalFaqs : activeTab === "pricing" ? pricingFaqs : serviceFaqs;

  return (
    <div className="bg-[#FAFAFA] min-h-screen font-sans text-gray-900">
      <Navbar />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-bold tracking-widest text-gray-500 uppercase mb-4 block"
          >
            FAQs
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold font-comfortaa text-gray-900 mb-6"
          >
            Frequently Asked Questions
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed mb-10"
          >
            Find answers to the most common questions about our interior design services, pricing, and process.
          </motion.p>
          
          <div className="flex flex-wrap justify-center gap-4">
            {["general", "pricing", "services"].map((tab) => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-3 rounded-full font-medium transition-colors capitalize ${activeTab === tab ? 'bg-black text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="bg-white rounded-3xl p-8 md:p-12 border border-gray-100 shadow-sm"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {currentFaqs.map((faq, index) => (
                <FAQItem key={index} question={faq.question} answer={faq.answer} />
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </section>

      <Newsletter />
      <Footer />
    </div>
  );
}

export default FAQ;