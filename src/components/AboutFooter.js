import React from "react";
import InstagramIcon from "../assets/about/instagram.svg";
import LinkedinIcon from "../assets/about/linkedIn.png";

const AboutFooter = () => {
  return (
    <footer className="bg-white px-[80px] py-[58px]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 mb-12">
          {/* Left Section */}
          <div>
            <h3 className="text-[36px] font-bold text-[#050234] mb-4">boco</h3>
            <p className="text-[#6562a4] mb-6 max-w-md">
              We are driven by quality and we’re 0 bullshit. If you think the
              same way, we love a good chat.
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:opacity-75">
                <img
                  src={InstagramIcon}
                  alt="Instagram"
                  className="w-6 h-6 object-contain"
                />
              </a>
              <a
                href="https://www.linkedin.com/in/prem-sathe-877a26273/"
                className="hover:opacity-75"
              >
                <img
                  src={LinkedinIcon}
                  alt="LinkedIn"
                  className="w-6 h-6 object-contain"
                />
              </a>
            </div>
          </div>

          {/* Right Section */}
          <div className="md:text-right">
            <h4 className="text-lg font-semibold text-[#050234] mb-4">
              Products
            </h4>
            <ul className="space-y-3 text-[#6562a4]">
              <li>
                <a href="#" className="hover:text-[#050234]">
                  Shopify Store Build
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#050234]">
                  Custom Landing Pages
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#050234]">
                  Case Studies
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-dashed border-[#d0c4f4] pt-6 text-sm text-[#6b6780]">
          © Copyright, <span className="text-[#050234] font-medium">BOCO</span>{" "}
          2025
        </div>
      </div>
    </footer>
  );
};

export default AboutFooter;
