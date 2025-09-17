// src/components/Features.js
import React from "react";
import ConversionIcon from "../assets/about/icon/Conversion.png";
import LightnightIcon from "../assets/about/icon/Lightnight.png";
import TimelineIcon from "../assets/about/icon/Timelines.png";
import Discover from "../assets/about/discover.png";

const AboutFeatures = () => {
  return (
    <section>
      {/* Top Discover Image */}
      <div className="flex justify-center">
        <img
          src={Discover}
          alt="Discover"
          className="w-[1200px] h-[529.25px] object-cover mb-0"
        />
      </div>

      {/* Features Grid */}
      <div className="w-[1440px] h-[560px] grid md:grid-cols-3 gap-8 bg-[#f6f3ff] pt-[120px] pr-[80px] pb-[120px] pl-[120px] mx-auto">
        {/* Card 1 */}
        <div className="bg-white rounded-2xl shadow-sm px-8 flex flex-col items-start w-[388px] h-[320px]">
          <img
            src={ConversionIcon}
            alt="Built for High Conversion Rate"
            className="mb-4 w-[104px] h-[110px] object-contain"
          />
          <h3 className="text-[24px] font-bold text-[#050234] mb-3 tracking-tight">
            Built for High <br />
            Conversion Rate
          </h3>
          <p className="text-[16px] text-[#050234] tracking-tight leading-relaxed">
            Our Core Focus for building any website is to ensure it reaches and
            outperforms Conversion Rate benchmarks
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-2xl shadow-sm px-8 flex flex-col items-start w-[388px] h-[320px]">
          <img
            src={LightnightIcon}
            alt="Lightning Fast & Visually Stable"
            className="mb-4 w-[104px] h-[110px] object-contain"
          />
          <h3 className="text-[24px] font-bold text-[#050234] mb-3 tracking-tight">
            Lightning Fast <br /> & Visually Stable
          </h3>
          <p className="text-[16px] text-[#050234] tracking-tight leading-relaxed">
            All our websites follow market leading benchmarks for Speed and
            Stability, ensuring user engagement & enhanced conversions
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-2xl shadow-sm px-8 flex flex-col items-start w-[388px] h-[320px]">
          <img
            src={TimelineIcon}
            alt="Timelines & Budgets On Track"
            className="mb-4 w-[104px] h-[110px] object-contain"
          />
          <h3 className="text-[24px] font-bold text-[#050234] mb-3 tracking-tight">
            Timelines & <br /> Budgets On Track
          </h3>
          <p className="text-[16px] text-[#050234] tracking-tight leading-relaxed">
            We have a well structured process for Strategy, Design &
            Development, with phase-wise updates to ensure we reach our
            milestones in time
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutFeatures;
