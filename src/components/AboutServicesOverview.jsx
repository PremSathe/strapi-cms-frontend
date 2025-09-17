import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Import new images
import service1 from "../assets/about/service/service1.png";
import service2 from "../assets/about/service/service2.png";
import service3 from "../assets/about/service/service3.png";

const cards = [
  { id: 1, img: service1, title: "Service 1" },
  { id: 2, img: service2, title: "Service 2" },
  { id: 3, img: service3, title: "Service 3" },
];

const AboutServicesOverview = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    if (currentIndex < cards.length - 3) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1440px] mx-auto text-center px-[80px]">
        {/* Carousel */}
        <div className="relative">
          {/* Cards Wrapper */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out gap-[15px]"
              style={{
                transform: `translateX(-${currentIndex * (100 / 3)}%)`,
                width: `${(cards.length / 3) * 100}%`,
              }}
            >
              {cards.map((card) => (
                <div key={card.id} className="w-1/3 flex justify-center">
                  <div className="bg-white">
                    <img
                      src={card.img}
                      alt={card.title}
                      className="object-cover"
                      style={{ width: "358px", height: "415.85px" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute bottom-4 left-4 bg-purple-200 hover:bg-purple-300 p-3 rounded-full shadow-md"
            style={{ marginLeft: "-70px" }}
          >
            <ChevronLeft className="w-6 h-6 text-purple-900" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute bottom-4 right-4 bg-purple-200 hover:bg-purple-300 p-3 rounded-full shadow-md"
            style={{ marginRight: "-70px" }}
          >
            <ChevronRight className="w-6 h-6 text-purple-900" />
          </button>
        </div>

        {/* Explore Case Studies Button */}
        <div className="mt-12">
          <button
            style={{
              color: "#050234",
              border: "1px solid #050234",
              height: "61px",
              padding: "18px 48px",
              fontSize: "16px",
            }}
            className="rounded-full font-medium"
          >
            Explore Case Studies
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutServicesOverview;

// import React, { useState, useEffect } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import axios from "axios";

// const AboutServicesOverview = () => {
//   const [cards, setCards] = useState([]);
//   const [currentIndex, setCurrentIndex] = useState(0);

//   // Fetch data from Strapi
//   useEffect(() => {
//     const fetchCards = async () => {
//       try {
//         const res = await axios.get(
//           "http://localhost:1337/api/about-services?populate=*"
//         );

//         console.log("Strapi raw response:", res.data);

//         // ✅ Example fix: if images are stored in a media field (check Strapi model)
//         const formatted = res.data.data.map((item) => {
//           const imgUrl = item?.images?.url || null; // adjust field name
//           // to match your CMS
//           console.log("hghh", item);
//           return {
//             id: item.id,
//             img: imgUrl ? `http://localhost:1337${imgUrl}` : null,
//           };
//         });

//         console.log("Formatted cards:", formatted);
//         setCards(formatted);
//       } catch (err) {
//         console.error("Error fetching About Service data:", err);
//       }
//     };

//     fetchCards();
//   }, []);

//   const nextSlide = () => {
//     if (currentIndex < cards.length - 6) {
//       setCurrentIndex(currentIndex + 1);
//     }
//   };

//   const prevSlide = () => {
//     if (currentIndex > 0) {
//       setCurrentIndex(currentIndex - 1);
//     }
//   };

//   return (
//     <section className="py-20 px-6 bg-white">
//       <div className="max-w-7xl mx-auto text-center">
//         {/* Carousel */}
//         <div className="relative">
//           {/* Cards Wrapper */}
//           <div className="overflow-hidden">
//             <div
//               className="flex transition-transform duration-500 ease-in-out"
//               style={{
//                 transform: `translateX(-${currentIndex * (100 / 6)}%)`,
//                 width: `${(cards.length / 6) * 100}%`,
//               }}
//             >
//               {cards.map((card, i) => (
//                 <div key={card.id} className="w-1/6 px-2 flex justify-center">
//                   {console.log("card image:", card)}
//                   <div className="bg-white rounded-xl overflow-hidden shadow-sm border">
//                     {card.img ? (
//                       <img
//                         src={card.img}
//                         alt={`About Service ${i + 1}`}
//                         style={{
//                           width: "188px",
//                           height: "379px",
//                           borderRadius: "8px",
//                         }}
//                       />
//                     ) : (
//                       <div
//                         style={{
//                           width: "188px",
//                           height: "379px",
//                           backgroundColor: "#f3f3f3",
//                         }}
//                         className="flex items-center justify-center text-gray-500 text-sm"
//                       >
//                         No Image
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Navigation Arrows */}
//           <button
//             onClick={prevSlide}
//             className="absolute bottom-4 left-4 bg-purple-200 hover:bg-purple-300 p-3 rounded-full shadow-md"
//             style={{ marginLeft: "-70px" }}
//           >
//             <ChevronLeft className="w-6 h-6 text-purple-900" />
//           </button>
//           <button
//             onClick={nextSlide}
//             className="absolute bottom-4 right-4 bg-purple-200 hover:bg-purple-300 p-3 rounded-full shadow-md"
//             style={{ marginRight: "-70px" }}
//           >
//             <ChevronRight className="w-6 h-6 text-purple-900" />
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutServicesOverview;
