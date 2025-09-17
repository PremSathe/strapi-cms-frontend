import React from "react";
import { ArrowUpRight } from "lucide-react";

const AboutStats = () => {
  return (
    <section className="bg-[#f5f3fe] w-[1440px] h-[550px] mx-auto flex flex-col items-center justify-center px-6">
      {/* Title */}
      <h2 className="text-[#050234] text-[48px] font-bold text-center mb-16">
        Let’s create something extraordinary together
      </h2>

      {/* Stats Grid */}
      <div className="flex justify-center gap-24 mb-16">
        <div className="flex flex-col items-center">
          <span className="text-[#050234] text-[48px] font-bold">90+</span>
          <p className="text-[#050234] text-[20px] text-center mt-2">
            Shopify & Shopify Plus Stores Created
          </p>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-[#050234] text-[48px] font-bold">150%</span>
          <p className="text-[#050234] text-[20px] text-center mt-2">
            Improvement in Conversion on average
          </p>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-[#050234] text-[48px] font-bold">100%</span>
          <p className="text-[#050234] text-[20px] text-center mt-2">
            Improvement in Load Speed
          </p>
        </div>
      </div>

      {/* Button */}
      <button
        className="flex items-center gap-4 bg-[#11024e] text-white px-4 py-2 rounded-full"
        style={{ padding: "5px 8px 5px 18px" }}
      >
        Talk to Us
        <span className="flex items-center justify-center w-12 h-12 rounded-full bg-white">
          <ArrowUpRight size={24} className="text-[#11024e]" />
        </span>
      </button>
    </section>
  );
};

export default AboutStats;

// 1440*791.44 title fs-48 padding 80 120, accordian fs of text is 18 accordian bg color=#f5f3fe 1200w*73.2h pad-22.5 45, multiple accordian open in one time and arrow of accordian rotate 180d after opening and closing it has our original now give me as per the ui and my instruction code and name of this component start with About
