import React from "react";

import brand1 from "../assets/brands/1.png";
import brand2 from "../assets/brands/2.png";
import brand3 from "../assets/brands/3.png";
import brand4 from "../assets/brands/4.png";
import brand5 from "../assets/brands/5.png";
import brand6 from "../assets/brands/6.png";
import brand7 from "../assets/brands/7.png";
import brand8 from "../assets/brands/8.png";
import brand9 from "../assets/brands/9.png";
import brand10 from "../assets/brands/10.png";
import brand11 from "../assets/brands/11.png";
import brand12 from "../assets/brands/12.png";

const BrandsSlider = () => {
  const brandImages = [
    brand1,
    brand2,
    brand3,
    brand4,
    brand5,
    brand6,
    brand7,
    brand8,
    brand9,
    brand10,
    brand11,
    brand12,
  ];

  return (
    <div className="py-16">
      <div className="max-w-1440 mx-auto px-6">
        {/* Title with border integrated into text */}
        <div className="mb-12 relative">
          <div className="absolute top-1/2 left-0 right-0 border-t border-[#d0c4f4] transform -translate-y-1/2"></div>
          <div className="inline-flex items-center bg-white rounded-full px-6 py-3 relative z-10 ml-8">
            <span className="text-[#f0be49] font-semibold bg-white px-2">
              ★★★★★
            </span>
            <span className="text-indigo-900 font-semibold bg-white px-2">
              90+ Brands & Counting
            </span>
          </div>
        </div>

        {/* Brands Marquee */}
        <div className="relative overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap">
            {[...brandImages, ...brandImages].map((brand, index) => (
              <div
                key={index}
                className="mx-8 flex-shrink-0 flex items-center justify-center"
              >
                <img
                  src={brand}
                  alt={`Brand ${index + 1}`}
                  width={183}
                  height={74}
                  className="object-contain"
                  style={{ width: "183px", height: "74px" }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom border */}
      <div className="max-w-1440 mx-auto px-6">
        <div className="border-b border-[#d0c4f4] mt-10"></div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
        .animate-marquee {
          animation: marquee 18s linear infinite; /* Adjust speed */
        }
      `}</style>
    </div>
  );
};

export default BrandsSlider;
