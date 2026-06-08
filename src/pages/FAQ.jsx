import { useState } from "react";

import Navbar from "../components/Navbar";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";
import FAQItem from "../components/FAQItem";

import "../styles/faq.css";

function FAQ() {
  const [activeTab, setActiveTab] = useState("general");

  const generalFaqs = [
    {
      question: "What makes your interior design services unique?",
      answer:
        "We combine aesthetics with functionality while tailoring every project to our client's lifestyle and vision.",
    },
    {
      question: "Do you work on both residential and commercial projects?",
      answer:
        "Yes. We handle residential homes, apartments, offices, retail spaces and commercial interiors.",
    },
    {
      question: "How do I get started with your interior design services?",
      answer:
        "Simply contact us and schedule a consultation where we discuss your goals and requirements.",
    },
    {
      question: "What is your design process?",
      answer:
        "Consultation, planning, concept development, design presentation and project execution.",
    },
    {
      question: "Do you work within a specific design style?",
      answer:
        "No. We customize every project according to the client's taste and needs.",
    },
    {
      question: "Can I be involved in the design process?",
      answer:
        "Absolutely. We encourage collaboration throughout the project.",
    },
    {
      question: "Do you source furniture and decor for clients?",
      answer:
        "Yes. We help source furniture, decor, lighting and accessories.",
    },
    {
      question: "Do you offer eco-friendly or sustainable design options?",
      answer:
        "Yes. We prioritize sustainable materials and eco-conscious solutions whenever possible.",
    },
    {
      question:
        "Can you redesign just one room, or do you only take full-home projects?",
      answer:
        "Both. We work on single-room makeovers as well as complete home transformations.",
    },
    {
      question:
        "How can I stay updated on interior design trends?",
      answer:
        "Subscribe to our newsletter and follow our blog for the latest design inspiration.",
    },
  ];

  const pricingFaqs = [
    {
      question:
        "How do you determine the cost of an interior design project?",
      answer:
        "Pricing depends on project size, scope, materials, furniture requirements and overall complexity.",
    },
    {
      question:
        "Do you offer fixed-price packages or hourly rates?",
      answer:
        "Yes. Depending on the project, we offer both fixed-price packages and hourly consultations.",
    },
    {
      question:
        "Are there any hidden costs in your pricing?",
      answer:
        "No. We provide transparent quotations and discuss all expected costs beforehand.",
    },
    {
      question:
        "Do you charge for the initial consultation?",
      answer:
        "Initial consultations may be complimentary depending on project requirements.",
    },
    {
      question:
        "Can I set a budget for my project?",
      answer:
        "Absolutely. We work closely with clients to create designs within their preferred budget.",
    },
    {
      question:
        "Do you require a deposit before starting a project?",
      answer:
        "Yes. A deposit is generally required before work begins.",
    },
    {
      question:
        "What payment methods do you accept?",
      answer:
        "We accept bank transfers, UPI, debit cards, credit cards and online payments.",
    },
    {
      question:
        "Do you offer financing options?",
      answer:
        "Financing options may be available for selected large-scale projects.",
    },
    {
      question:
        "Is there a minimum project cost?",
      answer:
        "Minimum project costs vary depending on the service selected.",
    },
    {
      question:
        "Do you offer discounts for bulk orders or multiple rooms?",
      answer:
        "Yes. Special pricing may be available for larger projects and multiple-room packages.",
    },
  ];

  const serviceFaqs = [
    {
      question:
        "What types of interior design services do you offer?",
      answer:
        "We provide residential, commercial, renovation, furniture selection, space planning and styling services.",
    },
    {
      question:
        "Can you work with my existing furniture and decor?",
      answer:
        "Yes. We can incorporate your existing furniture and decor into the new design.",
    },
    {
      question:
        "Do you offer virtual or online interior design consultations?",
      answer:
        "Yes. We offer online consultations and virtual design services.",
    },
    {
      question:
        "How long does an interior design project typically take?",
      answer:
        "Project timelines vary but typically range from a few weeks to several months.",
    },
    {
      question:
        "Do you handle project management and contractor coordination?",
      answer:
        "Yes. We oversee project execution and coordinate with contractors when required.",
    },
    {
      question:
        "Can I choose specific brands or materials for my project?",
      answer:
        "Absolutely. We always consider client preferences and requirements.",
    },
    {
      question:
        "Do you provide 3D renderings or design previews before starting?",
      answer:
        "Yes. We provide 3D visualizations and design previews during the planning phase.",
    },
    {
      question:
        "What if I don't like the initial design concept?",
      answer:
        "We offer revisions and collaborate closely until you're satisfied with the design direction.",
    },
    {
      question:
        "Do you offer staging services for real estate properties?",
      answer:
        "Yes. We provide home staging solutions for real estate presentations and sales.",
    },
    {
      question:
        "Can I book a consultation before committing to a full project?",
      answer:
        "Of course. Consultations are available independently before project commitment.",
    },
  ];

  const currentFaqs =
    activeTab === "general"
      ? generalFaqs
      : activeTab === "pricing"
      ? pricingFaqs
      : serviceFaqs;

  return (
    <>
      <Navbar />

      <section className="faq-page">

        <span className="faq-label">
          FAQs
        </span>

        <h1 className="faq-heading">
          Frequently Asked Questions
        </h1>

        <p className="faq-subtitle">
          These are the most frequently asked questions
          by our customers.
        </p>

        <div className="faq-tabs">

          <button
            className={activeTab === "general" ? "active" : ""}
            onClick={() => setActiveTab("general")}
          >
            General
          </button>

          <button
            className={activeTab === "pricing" ? "active" : ""}
            onClick={() => setActiveTab("pricing")}
          >
            Pricing
          </button>

          <button
            className={activeTab === "services" ? "active" : ""}
            onClick={() => setActiveTab("services")}
          >
            Services
          </button>

        </div>

        <div className="faq-list">

          {currentFaqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
            />
          ))}

        </div>

      </section>

      <Newsletter />
      <Footer />
    </>
  );
}

export default FAQ;