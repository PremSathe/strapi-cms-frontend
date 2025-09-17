import { ArrowUpRight } from "lucide-react";
import React from "react";

const PrimaryButton = ({ text }) => {
  return (
    <button
      className="flex relative items-center gap-8 bg-[#11024e] text-white px-2 py-2 pl-[32px] rounded-full min-w-[182px] h-full"
      // style={{ padding: "5px 8px 5px 18px" }}
    >
      {text}
      <span className="flex absolute right-[7px] top-[4px]  items-center justify-center w-12 h-12 rounded-full bg-white">
        <ArrowUpRight size={24} className="text-[#11024e]" />
      </span>
    </button>
  );
};

export default PrimaryButton;
