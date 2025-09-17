import React from "react";
import Audit from "../assets/about/audit.png";
import right from "../assets/check.svg";
import PrimaryButton from "./PrimaryButton";
import { ArrowUpRight } from "lucide-react";

const AboutAudit = () => {
  return (
    <section className="bg-white px-[117px] py-[100px] ">
      <div className="max-w-7xl mx-auto grid md:grid-cols-[2fr_3fr] items-center gap-[64px]">
        {/* Left - Image (40%) */}
        <div className="flex justify-center">
          <img
            src={Audit}
            alt="Hero Visual"
            className="w-full max-w-[480px] h-auto rounded-xl"
          />
        </div>

        {/* Right - Text (60%) */}
        <div>
          <h2 className="text-4xl md:text-5xl ml-[50px] font-bold text-[#050234] leading-tight tracking-tight gap-[36px]">
            Let’s Audit Your Website!
          </h2>

          <p className="mt-6 text-[#050234] text-[20px] font-semi-bold tracking-tight gap-[36px]">
            Do you have an eCommerce website with more than 10k monthly sessions
            to your store? Get a taste of what we can achieve for you, with a
            FREE website Audit outlining the changes and optimisations that may
            help you improve your website experience.
          </p>

          {/* Features */}
          <ul className="mt-6 space-y-3 text-[20px] text-[#050234] font-bold tracking-tight gap-[36px]">
            {[
              "Sign up for a FREE Audit",
              "Share the required brand details",
              "Sit back and wait for your audit report",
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
          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-8 h-[56px] items-center">
            <button
              className="flex relative items-center gap-4 bg-[#11024e] text-white px-6 py-2 pl-[32px] rounded-full h-[56px]"
              style={{ minWidth: "240px" }}
            >
              Audit My Website
              <span className="flex absolute right-[7px] top-[4px] items-center justify-center w-12 h-12 rounded-full bg-white">
                <ArrowUpRight size={24} className="text-[#11024e]" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutAudit;
