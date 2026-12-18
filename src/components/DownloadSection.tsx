import React from "react";
import { Chip } from "@mui/material";
import { APP_LINKS } from "../config";
import StoreButton from "./StoreButton";
import { AppleIcon, PlayStoreIcon } from "./StoreIcons";

export default function DownloadSection() {
  return (
    <div id="download" className="bg-gradient-to-r from-brand to-brand-dark text-white py-16 px-4 text-center">
      <h2 className="text-3xl font-bold mb-6">Ready to Explore Vietnam?</h2>
      <p className="mb-8">Get EnjoyVN Travel today. EnjoyVN Food is coming soon.</p>
      <div className="flex flex-col md:flex-row gap-6 justify-center items-center md:items-stretch">
        <div className="bg-white text-black rounded-xl p-6 shadow-md">
          <img src="/images/airplane.png" alt="EnjoyVN Travel" className="image-hover mb-4 rounded-lg mx-auto" />
          <h3 className="font-semibold text-lg mb-3">EnjoyVN Travel</h3>
          <div className="flex flex-wrap gap-4 justify-center">
            <StoreButton label="App Store" href={APP_LINKS.travelIos} icon={<AppleIcon />} />
            <StoreButton label="Play Store" href={APP_LINKS.travelAndroid} icon={<PlayStoreIcon />} />
          </div>
        </div>
        <div className="bg-white text-black rounded-xl p-6 shadow-md">
          <img src="/images/daodia.png" alt="EnjoyVN Food" className="image-hover mb-4 rounded-lg mx-auto" />
          <h3 className="font-semibold text-lg mb-3">EnjoyVN Food</h3>
          <Chip label="Coming soon" color="primary" variant="outlined" />
        </div>
      </div>
    </div>
  );
}
