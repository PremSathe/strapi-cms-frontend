import React from "react";
import HeroSection from "../components/HeroSection";
import Navbar from "../components/Navbar";
import BrandStatement from "../components/BrandStatement";
import ServicesOverview from "../components/ServicesOverview";
import ExperienceSection from "../components/ExperienceSection";
import ServicesDetails from "../components/ServicesDetails";
import CaseStudies from "../components/CaseStudies";
import CtaSection from "../components/CtaSection";
import Footer from "../components/Footer";

function HomePage() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <BrandStatement />
      <ServicesOverview />
      <ExperienceSection />
      <ServicesDetails />
      <CaseStudies />
      <CtaSection />
      <Footer />
    </div>
  );
}

export default HomePage;
