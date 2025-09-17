import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import PrimaryButton from "./PrimaryButton";

const Navbar = () => {
  const currentHref = window.location.pathname;
  const menuList = [
    {
      title: "Shopify Store Build",
      link: "/shopify",
    },
    {
      title: "Landing Page Design",
      link: "#landing",
    },
    {
      title: "Case Studies",
      link: "#case-studies",
    },
  ];

  return (
    <header className="flex justify-between items-center p-[24px_80px] h-[104px] bg-white top-0 z-50">
      <Link
        to="/"
        className="text-3xl md:text-4xl tracking-[-1.5px] font-black text-[#050234]"
      >
        boco
      </Link>

      {/* Navigation with border + rounded */}
      <nav className="hidden md:flex justify-between font-bold border border-[#d0c4f4] rounded-full p-[6px] min-w-[598.13px] min-h-[55.2px]">
        {menuList?.map((ele, i) => (
          <Link
            key={i}
            to={ele.link}
            className={`text-[#11024e] text-base p-[8px_28px] rounded-full ${
              currentHref === ele.link && "bg-[#f5f3fe]"
            }`}
          >
            {ele.title}
          </Link>
        ))}
      </nav>

      <PrimaryButton text="Talk to Us" />
    </header>
  );
};

export default Navbar;
