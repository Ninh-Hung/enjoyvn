import React from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import FoodAppSection from "./components/FoodAppSection";
import TravelAppSection from "./components/TravelAppSection";
import FeaturesSection from "./components/FeaturesSection";
import DownloadSection from "./components/DownloadSection";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="font-sans">
      <Header />
      <HeroSection />
      <TravelAppSection />
      <FoodAppSection />
      <FeaturesSection />
      <DownloadSection />
      <Footer />
    </div>
  );
}

export default App;
