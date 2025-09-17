// src/components/CaseStudies.js
import React from "react";
import Fashion from "../assets/case-studies/fashion.png";
import Health from "../assets/case-studies/Health&Wellness.png";

const caseStudies = [
  { image: Fashion, alt: "Fashion Case Study" },
  { image: Health, alt: "Health & Wellness Case Study" },
];

const CaseStudies = () => {
  return (
    <section className="py-20 px-6 bg-white">
      {/* Heading */}
      <h2
        className="text-center font-bold mb-12"
        style={{ fontSize: "48px", color: "#050234" }}
      >
        Read our recent Case Studies
      </h2>

      {/* Case Study Images */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8">
        {caseStudies.map((study, index) => (
          <div key={index} className="rounded-2xl overflow-hidden">
            <img
              src={study.image}
              alt={study.alt}
              width={568}
              height={637}
              className="object-cover rounded-2xl"
              style={{ width: "568px", height: "637px" }}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default CaseStudies;
