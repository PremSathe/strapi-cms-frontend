import React from "react";
import conversion from "../assets/service-details/conversion.png";
import uiux from "../assets/service-details/ui-ux.png";
import web from "../assets/service-details/web.png";
import checkIcon from "../assets/check.svg"; // check.svg for list items

const services = [
  {
    title: "Conversion Rate Optimisation",
    icon: conversion,
    items: [
      "Design Optimization",
      "Speed Optimization",
      "On Page SEO",
      "Tech Maintenance & Support",
    ],
  },
  {
    title: "UI / UX Design",
    icon: uiux,
    items: [
      "Landing Pages",
      "Visual Identity (Web & Digital)",
      "Icons & Illustrations",
      "Assets & Components",
    ],
  },
  {
    title: "Web Development",
    icon: web,
    items: [
      "Code & E-commerce Customization",
      "Third Party & Custom Apps",
      "Front End Development",
      "Back end & CMS Setup",
    ],
  },
];

const ServicesDetails = () => {
  return (
    <section id="services" className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto relative">
        <div className="grid md:grid-cols-3 gap-8 mb-16 relative">
          {services.map((service, index) => (
            <div
              key={index}
              className="relative bg-[#F8F6FF] p-10 rounded-2xl border border-gray-100 shadow-sm"
            >
              {/* Icon above heading */}
              <div className="mb-6 flex justify-left">
                <img
                  src={service.icon}
                  alt={service.title}
                  width={155}
                  height={107}
                  className="object-contain"
                />
              </div>

              {/* Title */}
              <h3 className="text-[28px] font-bold text-[#050234] mb-6 text-left">
                {service.title}
              </h3>

              {/* List */}
              <ul className="space-y-4">
                {service.items.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start text-[#1a1a2e] text-lg"
                  >
                    <img
                      src={checkIcon}
                      alt="check"
                      className="w-5 h-5 mr-3 mt-1 flex-shrink-0"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              {/* Dotted connector (only for middle cards) */}
              {index < services.length - 1 && (
                <div className="hidden md:block absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2">
                  <div className="border-dashed border-r-2 border-[#C6B8F4] h-20"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesDetails;
