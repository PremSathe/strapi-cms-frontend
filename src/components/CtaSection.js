import { ArrowUpRight } from "lucide-react";
import React from "react";

const CtaSection = () => {
  return (
    <section className="">
      <div className="max-w-7xl mx-auto text-center py-20 px-6 bg-[#f5f3fe] text-[#050234]">
        <h2 className="text-3xl md:text-4xl font-bold mb-8">
          Let’s Get Started
        </h2>
        <div className="flex flex-col md:flex-row justify-center gap-6">
          <button
            className="flex items-center gap-8 bg-[#11024e] text-white px-2 py-2 rounded-full"
            style={{ padding: "5px 8px 5px 18px" }}
          >
            Book a Call
            <span className="flex items-center justify-center w-12 h-12 rounded-full bg-white">
              <ArrowUpRight size={24} className="text-[#11024e]" />
            </span>
          </button>
          <button className="px-8 py-3 border-2 border-[#050234] text-[#050234] rounded-full font-semibold">
            Audit your Website
          </button>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
