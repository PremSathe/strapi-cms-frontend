import React from "react";
import { Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-white">
      <div className="max-w-7xl  border-t border-[#d0c4f4]  mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-10 mb-12">
          {/* Left Section */}
          <div>
            <h3 className="text-2xl font-bold text-[#050234] mb-4">boco</h3>
            <p className="text-[#6562a4] mb-6 max-w-md">
              We are driven by quality and we’re 0 bullshit. If you think the
              same way, we love a good chat.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-[#050234] hover:text-[#6b6780]">
                <Instagram size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/prem-sathe-877a26273/"
                className="text-[#050234] hover:text-[#6b6780]"
              >
                <Linkedin size={24} />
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
        <div className="border-t border-[#d6cde8] pt-6 text-sm text-[#6b6780]">
          © Copyright, <span className="text-[#050234] font-medium">BOCO</span>{" "}
          2025
        </div>
      </div>
    </footer>
  );
};

export default Footer;
