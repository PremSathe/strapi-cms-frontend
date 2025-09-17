import React from "react";
import Custom from "../assets/about/Customised.png";
import right from "../assets/check.svg";

const AboutShopify = () => {
  return (
    <section className="bg-white px-6 md:px-10 py-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-[2fr_3fr] items-center gap-12">
        {/* Left - Image (40%) */}
        <div className="flex justify-center">
          <img
            src={Custom}
            alt="Hero Visual"
            className="w-full max-w-[480px] h-auto rounded-xl"
          />
        </div>

        {/* Right - Text (60%) */}
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#050234] leading-tight tracking-tight p-[19px]">
            Customised Shopify
            <br /> Solutions Tailored to Your Needs
          </h2>

          <p className="mt-6 text-[#050234] text-lg font-bold tracking-tight p-[19px]">
            From sleek design to flawless functionality, we build Shopify stores
            that captivate and convert. We focus on every touchpoint, optimizing
            the user journey to maximize sales and engagement.
          </p>

          {/* Features */}
          <ul className="mt-6 space-y-3 text-lg text-[#050234] font-bold tracking-tight p-[19px]">
            {[
              "Unmatched Speed & Stability",
              "Build for Conversions",
              "Reduced App Stack & Developer Dependencies",
              "Fully Integrated with your tools",
              "Highly Scalable",
            ].map((feature, index) => (
              <li key={index} className="flex items-center">
                <img
                  src={right}
                  alt="right"
                  className="w-[27px] h-[23px] mr-3"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AboutShopify;
