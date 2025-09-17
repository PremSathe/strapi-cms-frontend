import React from "react";
import { ArrowUpRight } from "lucide-react";
import heroImg from "../assets/hero-section.png";
import right from "../assets/check.svg";
import PrimaryButton from "./PrimaryButton";
import SecondaryButton from "./SecondaryButton";
const HeroSection = () => {
  return (
    <section className="bg-white px-6 md:px-10 py-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-[3fr_2fr] items-center gap-12">
        {/* Left Text (60%) */}
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#050234] leading-tight">
            We build high-converting <br /> Shopify stores that drive Profit
          </h2>
          <p className="mt-6 text-[#050234] text-lg">
            We're a leading Shopify & Shopify Plus agency who design and develop
            strategic ecommerce websites
          </p>

          {/* Features */}
          <ul className="mt-6 space-y-3 text-lg text-[#050234] font-medium">
            <li className="flex items-center">
              <span className="text-green-500 mr-2">
                <img src={right} alt="right" />
              </span>
              Unmatched Speed & Stability
            </li>
            <li className="flex items-center">
              <span className="text-green-500 mr-2">
                <img src={right} alt="right" />
              </span>
              Build for Conversions
            </li>
            <li className="flex items-center">
              <span className="text-green-500 mr-2">
                <img src={right} alt="right" />
              </span>
              Reduced App Stack & Developer Dependencies
            </li>
          </ul>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4 h-[56px]">
            <SecondaryButton text=" Audit My Website" />
            <PrimaryButton text="Talk to Us" />
          </div>
        </div>

        {/* Right Image (40%) */}
        <div className="flex justify-center">
          <img
            src={heroImg}
            alt="Hero Visual"
            className="w-full h-auto rounded-xl "
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
