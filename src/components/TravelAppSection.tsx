import React from "react";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import TravelCtaButton from "./TravelCtaButton";

export default function TravelAppSection() {
  return (
    <div id="travel" className="bg-brand-light">
      <div className="py-16 px-8 flex flex-col lg:flex-row items-center container mx-auto">
        <div className="grid grid-cols-2 gap-4 mb-8 lg:mb-0 lg:mr-12">
          <img src="/images/ruongbacthang.jpg" alt="Rice terraces" className="image-hover rounded-xl shadow-lg" />
          <img src="/images/canhdong.jpg" alt="Rice fields" className="image-hover rounded-xl shadow-lg" />
          <img src="/images/thacnuoc.jpg" alt="Waterfall" className="image-hover rounded-xl shadow-lg" />
          <img src="/images/phuquoc.jpg" alt="Phu Quoc" className="image-hover rounded-xl shadow-lg" />
        </div>
        <div className="max-w-md">
          <h2 className="text-2xl font-bold flex items-center gap-2 mb-4">
            <FlightTakeoffIcon color="primary" /> EnjoyVN Travel
          </h2>
          <p className="mb-4">
            Explore Vietnam's stunning landscapes, rich culture, and hidden gems.
            Check in at the places you visit and plan your journey with local tips.
          </p>
          <ul className="list-disc pl-6 mb-4 text-gray-700">
            <li>Check-in at places you visit</li>
            <li>Travel guides</li>
            <li>Local tips</li>
          </ul>
          <TravelCtaButton />
        </div>
      </div>
    </div>
  );
}
