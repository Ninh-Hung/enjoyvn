import React from "react";
import { Chip } from "@mui/material";
import TravelCtaButton from "./TravelCtaButton";

const images = [
  { src: "/images/halong.jpg", alt: "Halong Bay" },
  { src: "/images/hoian.jpg", alt: "Hoi An" },
  { src: "/images/pho.jpg", alt: "Pho" },
  { src: "/images/banhmi.jpg", alt: "Banh Mi" },
];

export default function HeroSection() {
  return (
    <div className="bg-gradient-to-r from-brand to-brand-dark text-white">
      <div className="container mx-auto py-12 px-4 flex flex-col lg:flex-row items-center justify-between">
        <div className="max-w-lg w-full">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">
            Discover Vietnam with EnjoyVN
          </h1>
          <p className="mb-6 text-base sm:text-lg">
            EnjoyVN Travel helps you check in, find travel guides and local tips
            across Vietnam. EnjoyVN Food is coming soon.
          </p>
          <div className="flex flex-col gap-3">
            <TravelCtaButton light className="sm:w-[50%] w-[100%]" />
            <Chip
              label="EnjoyVN Food - Coming soon"
              variant="outlined"
              sx={{ color: "#fff", borderColor: "#fff", alignSelf: "flex-start" }}
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-8 lg:mt-0 w-full max-w-xs sm:max-w-sm md:max-w-md">
          {images.map((img) => (
            <img
              key={img.src}
              src={img.src}
              alt={img.alt}
              className="image-hover rounded-xl shadow-lg object-cover w-full h-32 sm:h-40"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
