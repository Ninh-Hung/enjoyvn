import React from "react";
import StarIcon from "@mui/icons-material/Star";
import SmartphoneIcon from "@mui/icons-material/Smartphone";

export default function FeaturesSection() {
  return (
    <div id="features" className="py-16 px-8 text-center">
      <h2 className="text-3xl font-bold mb-10">Why Choose EnjoyVN?</h2>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="p-6 border rounded-xl shadow-sm">
          <img src="/images/heart.png" alt="Local Expertise" className="image-hover mx-auto mb-4" />
          <h3 className="text-xl font-semibold mt-4">Local Expertise</h3>
          <p>Curated by Vietnamese locals who know the best spots</p>
        </div>
        <div className="p-6 border rounded-xl shadow-sm">
          <SmartphoneIcon color="primary" fontSize="large" />
          <h3 className="text-xl font-semibold mt-4">User-Friendly</h3>
          <p>Intuitive design that works perfectly on any device</p>
        </div>
        <div className="p-6 border rounded-xl shadow-sm">
          <StarIcon color="primary" fontSize="large" />
          <h3 className="text-xl font-semibold mt-4">Premium Quality</h3>
          <p>High-quality content and reliable recommendations</p>
        </div>
      </div>
    </div>
  );
}
