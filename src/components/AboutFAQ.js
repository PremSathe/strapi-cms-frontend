// src/components/AboutFAQ.jsx
import { useState } from "react";

const faqData = [
  {
    question: "What is the overall turnaround time for a Shopify project?",
    answer:
      "Our Shopify projects typically take between 45-90 days, depending on the complexity and scope of the work. We’ll provide a clear timeline based on your specific requirements.",
  },
  {
    question: "Why should I choose Shopify for my e-commerce store?",
    answer:
      "Shopify is a highly flexible and scalable platform that’s ideal for businesses of all sizes. It offers built-in security, extensive customization options, and powerful integrations to help drive sales and enhance customer experience.",
  },
  {
    question: "What does your free audit include?",
    answer:
      "Our free audit covers a detailed review of your store’s design, performance, user experience, and conversion potential. You’ll receive actionable insights to enhance key metrics and optimize your store for growth.",
  },
  {
    question: "Do you offer post-launch support and maintenance?",
    answer:
      "Yes, we provide 30 days of complimentary post-launch support to ensure your site is running smoothly and help you get comfortable with managing your store. We also have Tech Maintenance Packaged paid by the hour, where you can handover your entire tech maintenance and optimisation to us.",
  },
  {
    question: "Can you help with migrating my existing store to Shopify?",
    answer:
      "Absolutely! We specialize in seamless migrations from various platforms to Shopify, ensuring your data, products, and design elements are transitioned smoothly with minimal downtime.",
  },
];

const AboutFAQ = () => {
  const [openIndexes, setOpenIndexes] = useState([]); // all closed by default

  const toggleAccordion = (index) => {
    if (openIndexes.includes(index)) {
      setOpenIndexes(openIndexes.filter((i) => i !== index));
    } else {
      setOpenIndexes([...openIndexes, index]);
    }
  };

  return (
    <div className="flex flex-col items-center bg-white min-h-screen text-[#050234]">
      <div className="w-full max-w-[1440px]">
        {/* Header */}
        <div className="text-center py-[80px] px-[120px]">
          <h1 className="text-[48px] font-bold tracking-tight">
            Frequently Asked Questions
          </h1>
        </div>

        {/* Accordion */}
        <div className="flex flex-col items-center">
          <div className="w-full max-w-[1200px]">
            {faqData.map((item, index) => {
              const isOpen = openIndexes.includes(index);
              return (
                <div
                  key={index}
                  className="mb-5 rounded-xl overflow-hidden bg-[#f5f3fd]"
                  style={{ height: isOpen ? "auto" : "73.2px" }}
                >
                  {/* Question */}
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="w-full flex justify-between items-center bg-[#f5f3fe] px-[45px] py-[22.5px] text-left cursor-pointer transition"
                  >
                    <h3 className="text-[18px] font-semibold">
                      {item.question}
                    </h3>
                    <svg
                      className={`w-5 h-5 text-[#050234] transform transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      //   xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>

                  {/* Answer with dashed line */}
                  <div
                    className={`px-[45px] ${
                      isOpen
                        ? "py-5 max-h-[500px] border-t border-dashed border-[#d0c4f4]"
                        : "max-h-0 py-0"
                    }`}
                  >
                    <p className="text-[18px] leading-relaxed">{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutFAQ;
