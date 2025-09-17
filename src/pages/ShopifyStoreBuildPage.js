import React from "react";
import Navbar from "../components/Navbar";
import AboutHero from "../components/AboutHero";
import AboutFeatures from "../components/AboutFeatures";
import AboutShopify from "../components/AboutShopify";
import AboutServicesOverview from "../components/AboutServicesOverview";
import AboutAudit from "../components/AboutAudit";
import AboutStats from "../components/AboutStats";
import AboutFAQ from "../components/AboutFAQ";
import AboutFooter from "../components/AboutFooter";

function ShopifyStoreBuildPage() {
  return (
    <div>
      <Navbar />
      <AboutHero />
      <AboutFeatures />
      <AboutShopify />
      <AboutServicesOverview />
      <AboutAudit />
      <AboutStats />
      <AboutFAQ />
      <AboutFooter />
    </div>
  );
}

export default ShopifyStoreBuildPage;
