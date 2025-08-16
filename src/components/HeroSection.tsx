import React from "react";
import { Button } from "@mui/material";
import DownloadIcon from '@mui/icons-material/Download';

export default function HeroSection() {
  return (
    <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
      <div className="container mx-auto py-12 px-4 flex flex-col lg:flex-row items-center justify-between">
        <div className="max-w-lg w-full">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">
            Discover Vietnam's <span className="text-yellow-300">Food & Travel Wonders</span>
          </h1>
          <p className="mb-6 text-base sm:text-lg">
            Two amazing apps to explore Vietnam's incredible cuisine and breathtaking destinations
          </p>
          <div className="flex flex-col gap-3">
            <Button
              variant="contained"
              className="sm:w-[50%] w-[100%]"
              color="info"
              startIcon={<DownloadIcon />}
              sx={{ textTransform: "capitalize" }}
            >
              Download Food App
            </Button>
            <Button
              variant="contained"
              color="success"
              startIcon={<DownloadIcon />}
              sx={{ textTransform: "capitalize" }}
              className="sm:w-[50%] w-[100%]"
            >
              Download Travel App
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:col-span-2 mt-8 lg:mt-0 w-full max-w-xs sm:max-w-sm md:max-w-md">
          <img
            src="/images/pho.jpg"
            alt="Pho"
            className="rounded-xl shadow-lg object-cover w-full h-32 sm:h-40"
          />
          <img
            src="/images/halong.jpg"
            alt="Halong Bay"
            className="rounded-xl shadow-lg object-cover w-full h-32 sm:h-40"
          />
          <img
            src="/images/banhmi.jpg"
            alt="Banh Mi"
            className="rounded-xl shadow-lg object-cover w-full h-32 sm:h-40"
          />
          <img
            src="/images/hoian.jpg"
            alt="Hoi An"
            className="rounded-xl shadow-lg object-cover w-full h-32 sm:h-40"
          />
        </div>
      </div>
    </div>
  );
}