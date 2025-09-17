import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import axios from "axios";

const ServicesOverview = () => {
  const [cards, setCards] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Fetch data from Strapi
  useEffect(() => {
    const fetchCards = async () => {
      try {
        const res = await axios.get(
          "http://localhost:1337/api/about-services?populate=*"
        );

        console.log("Strapi raw response:", res.data);

        const formatted = res.data.data.map((item) => {
          const imgUrl = item?.images?.url || null; // adjust field name
          return {
            id: item.id,
            img: imgUrl ? `http://localhost:1337${imgUrl}` : null,
          };
        });

        console.log("Formatted cards:", formatted);
        setCards(formatted);
      } catch (err) {
        console.error("Error fetching About Service data:", err);
      }
    };

    fetchCards();
  }, []);

  const nextSlide = () => {
    if (currentIndex < cards.length - 6) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto text-center">
        {/* Heading */}
        <h2
          className="font-bold mb-8"
          style={{ fontSize: "48px", color: "#050234" }}
        >
          Stunningly Crafted Shopify Solutions
          <br />
          <span style={{ color: "#050234" }}>Driven by Insights</span>
        </h2>

        {/* Paragraph */}
        <p
          className="max-w-5xl mx-auto leading-relaxed mb-12"
          style={{ fontSize: "20px", color: "#050234" }}
        >
          As Shopify Partners and a leading eCommerce Web Design Agency, we
          empower brands to thrive through strategic design and robust Shopify
          development. We bring a fresh strategic approach to your brand,
          focussing on delivering pixel perfect websites, built for Conversions
          & Growth.
        </p>

        {/* Carousel */}
        <div className="relative">
          {/* Cards Wrapper */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / 6)}%)`,
                width: `${(cards.length / 6) * 100}%`,
              }}
            >
              {cards.map((card, i) => (
                <div key={card.id} className="w-1/6 px-2 flex justify-center">
                  {console.log("card image:", card)}
                  <div className="bg-white rounded-xl overflow-hidden shadow-sm border">
                    {card.img ? (
                      <img
                        src={card.img}
                        alt={`About Service ${i + 1}`}
                        style={{
                          width: "188px",
                          height: "379px",
                          borderRadius: "8px",
                        }}
                      />
                    ) : (
                      <div
                        style={{
                          width: "188px",
                          height: "379px",
                          backgroundColor: "#f3f3f3",
                        }}
                        className="flex items-center justify-center text-gray-500 text-sm"
                      >
                        No Image
                      </div>
                    )}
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
      </div>
    </section>
  );
};

export default ServicesOverview;

// import React, { useState } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";

// // Import your images
// import image1 from "../assets/carousel/1.png";
// import image2 from "../assets/carousel/2.png";
// import image3 from "../assets/carousel/3.png";
// import image4 from "../assets/carousel/4.png";
// import image5 from "../assets/carousel/5.png";
// import image6 from "../assets/carousel/6.png";
// import image7 from "../assets/carousel/7.png";
// import image8 from "../assets/carousel/8.png";

// const cards = [
//   { id: 1, img: image1, title: "Stylish Wardrobe" },
//   { id: 2, img: image2, title: "Moringa Capsules" },
//   { id: 3, img: image3, title: "Natural Haircare" },
//   { id: 4, img: image4, title: "Date & Walnut Bars" },
//   { id: 5, img: image5, title: "Pastel Owlet Book" },
//   { id: 6, img: image6, title: "Bestsellers Collection" },
//   { id: 7, img: image7, title: "Extra Card" },
//   { id: 8, img: image8, title: "Extra Card" },
// ];

// const ServicesOverview = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);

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
//         {/* Heading */}
//         <h2
//           className="font-bold mb-8"
//           style={{ fontSize: "48px", color: "#050234" }}
//         >
//           Stunningly Crafted Shopify Solutions
//           <br />
//           <span style={{ color: "#050234" }}>Driven by Insights</span>
//         </h2>

//         {/* Paragraph */}
//         <p
//           className="max-w-5xl mx-auto leading-relaxed mb-12"
//           style={{ fontSize: "20px", color: "#050234" }}
//         >
//           As Shopify Partners and a leading eCommerce Web Design Agency, we
//           empower brands to thrive through strategic design and robust Shopify
//           development. We bring a fresh strategic approach to your brand,
//           focussing on delivering pixel perfect websites, built for Conversions
//           & Growth.
//         </p>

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
//               {cards.map((card) => (
//                 <div key={card.id} className="w-1/6 px-2 flex justify-center">
//                   <div className="bg-white rounded-xl overflow-hidden shadow-sm border">
//                     <img
//                       src={card.img}
//                       alt={card.title}
//                       width={188}
//                       height={379}
//                       className="object-cover"
//                       style={{ width: "188px", height: "379px" }}
//                     />
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Navigation Arrows at Bottom Left & Right */}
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

// export default ServicesOverview;
