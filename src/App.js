// import React from "react";
// import HeroSection from "./components/HeroSection";
// // import { Name } from "ajv";
// import Navbar from "./components/Navbar";
// import BrandStatement from "./components/BrandStatement";
// import ServicesOverview from "./components/ServicesOverview";
// import ExperienceSection from "./components/ExperienceSection";
// import ServicesDetails from "./components/ServicesDetails";
// import CaseStudies from "./components/CaseStudies";
// import CtaSection from "./components/CtaSection";
// import Footer from "./components/Footer";

// function App() {
//   return (
//     <div className="App">
//       <Navbar />
//       <HeroSection />
//       <BrandStatement />
//       <ServicesOverview />
//       <ExperienceSection />
//       <ServicesDetails />
//       <CaseStudies />
//       <CtaSection />
//       <Footer />
//     </div>
//   );
// }

// export default App;

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ShopifyStoreBuildPage from "./pages/ShopifyStoreBuildPage";

function App() {
  return (
    <Router>
      <div className="App max-w-[1440px] mx-auto">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shopify" element={<ShopifyStoreBuildPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
