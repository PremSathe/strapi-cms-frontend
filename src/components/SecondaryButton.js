import React from "react";

const SecondaryButton = ({ text }) => {
  return (
    <button className="px-6 py-3 border-2 border-[#050234] rounded-full text-[#050234] font-semibold hover:bg-indigo-50 transition-colors">
      {text}
    </button>
  );
};

export default SecondaryButton;
