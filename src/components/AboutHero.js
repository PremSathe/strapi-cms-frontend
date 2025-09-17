import { ArrowUpRight } from "lucide-react";
import React, { useEffect, useState } from "react";
import axios from "axios";

const STRAPI_URL = process.env.REACT_APP_STRAPI_URL || "http://localhost:1337";

const AboutHero = () => {
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const fetchAboutHome = async () => {
      try {
        const res = await axios.get(`${STRAPI_URL}/api/about-homes?populate=*`);
        console.log("Strapi raw response:", res.data);

        // normalize the response shape (array or single object)
        const raw = res?.data?.data;
        let item = null;
        if (Array.isArray(raw) && raw.length > 0) item = raw[0];
        else if (raw && typeof raw === "object") item = raw;

        // attributes may be nested under `attributes`
        const attrs = item?.attributes ?? item ?? null;

        if (mounted) setAboutData(attrs);
      } catch (err) {
        console.error("Error fetching AboutHero data:", err);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchAboutHome();
    return () => {
      mounted = false;
    };
  }, []);

  // friendly multi-key fallback for different field names you might have
  const title =
    aboutData?.title ??
    aboutData?.We_Design ??
    aboutData?.we_design ??
    aboutData?.weDesign ??
    null;

  const description =
    aboutData?.description ??
    aboutData?.subtext ??
    aboutData?.sub_text ??
    aboutData?.subText ??
    null;

  return (
    <section className="pt-[120px] pb-0 px-[120px] text-center">
      <div className="max-w-7xl mx-auto text-[#050234]">
        {/* Heading */}
        <h2 className="text-[48px] md:text-5xl font-bold mb-6 tracking-[.96px] leading-[120%] ">
          {loading ? "Loading title..." : title || ""}
          <br className="hidden md:block" />
          {/* keep your original fallback content for the line after break if needed */}
        </h2>

        <p className="text-lg md:text-xl mb-8">
          {loading ? "Loading description..." : description || ""}
        </p>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row justify-center gap-6">
          <button className="px-6 py-3 border-2 border-[#050234] text-[#050234] rounded-full font-semibold hover:bg-indigo-50 transition-colors">
            Audit My Website
          </button>

          <button
            className="flex items-center gap-4 bg-[#11024e] text-white px-4 py-2 rounded-full"
            style={{ padding: "5px 8px 5px 18px" }}
          >
            Talk to Us
            <span className="flex items-center justify-center w-12 h-12 rounded-full bg-white">
              <ArrowUpRight size={24} className="text-[#11024e]" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;

// ___________________________________________________
// import { ArrowUpRight } from "lucide-react";
// import React from "react";

// const AboutHero = () => {
//   return (
//     <section className="py-20 px-6 text-center">
//       <div className="max-w-7xl mx-auto text-[#050234]">
//         {/* Heading */}
//         <h2 className="text-4xl md:text-5xl font-bold mb-6">
//           We Design, Develop & Build Shopify Stores with{" "}
//           <br className="hidden md:block" /> growth at their core
//         </h2>
//         <p className="text-lg md:text-xl mb-8">
//           We’re a team of Growth focussed Shopify Experts, that help you build
//           High Quality Websites that convert!
//         </p>

//         {/* Buttons */}
//         <div className="flex flex-col md:flex-row justify-center gap-6">
//           <button className="px-6 py-3 border-2 border-[#050234] text-[#050234] rounded-full font-semibold hover:bg-indigo-50 transition-colors">
//             Audit My Website
//           </button>

//           <button
//             className="flex items-center gap-4 bg-[#11024e] text-white px-4 py-2 rounded-full"
//             style={{ padding: "5px 8px 5px 18px" }}
//           >
//             Talk to Us
//             <span className="flex items-center justify-center w-12 h-12 rounded-full bg-white">
//               <ArrowUpRight size={24} className="text-[#11024e]" />
//             </span>
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutHero;
