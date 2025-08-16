import React from "react";
import { Button } from "@mui/material";

const AppleIcon = () => (
  <svg
    width="13"
    height="14"
    viewBox="0 0 13 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ marginRight: 8, display: "inline-block", verticalAlign: "middle" }}
  >
    <path d="M10.35 7.39688C10.3438 6.25 10.8625 5.38437 11.9125 4.74687C11.325 3.90625 10.4375 3.44375 9.26562 3.35313C8.15625 3.26563 6.94375 4 6.5 4C6.03125 4 4.95625 3.38438 4.1125 3.38438C2.36875 3.4125 0.515625 4.775 0.515625 7.54688C0.515625 8.36563 0.665625 9.21146 0.965625 10.0844C1.36562 11.2313 2.80937 14.0437 4.31562 13.9969C5.10312 13.9781 5.65937 13.4375 6.68437 13.4375C7.67812 13.4375 8.19375 13.9969 9.07187 13.9969C10.5906 13.975 11.8969 11.4188 12.2781 10.2688C10.2406 9.30938 10.35 7.45625 10.35 7.39688ZM8.58125 2.26562C9.43438 1.25312 9.35625 0.33125 9.33125 0C8.57813 0.04375 7.70625 0.5125 7.20937 1.09063C6.6625 1.70938 6.34063 2.475 6.40938 3.3375C7.225 3.4 7.96875 2.98125 8.58125 2.26562Z" fill="white"/>
  </svg>
);

const PlayStoreIcon = () => (
  <svg
    width="17"
    height="16"
    viewBox="0 0 17 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ marginRight: 8, display: "inline-block", verticalAlign: "middle" }}
  >
    <g clipPath="url(#clip0_113_290)">
      <path d="M10.9938 7.32188L4.0969 0.40625L12.8719 5.44375L10.9938 7.32188ZM2.2969 0C1.89065 0.2125 1.61877 0.6 1.61877 1.10312V14.8938C1.61877 15.3969 1.89065 15.7844 2.2969 15.9969L10.3156 7.99687L2.2969 0ZM15.5844 7.05L13.7438 5.98438L11.6906 8L13.7438 10.0156L15.6219 8.95C16.1844 8.50312 16.1844 7.49688 15.5844 7.05ZM4.0969 15.5938L12.8719 10.5562L10.9938 8.67813L4.0969 15.5938Z" fill="white"/>
    </g>
    <defs>
      <clipPath id="clip0_113_290">
        <path d="M0.828125 0H16.8281V16H0.828125V0Z" fill="white"/>
      </clipPath>
    </defs>
  </svg>
);

export default function DownloadSection() {
  return (
    <div className="bg-gradient-to-r from-orange-500 to-green-500 text-white py-16 text-center">
      <h2 className="text-3xl font-bold mb-6">Ready to Explore Vietnam?</h2>
      <p className="mb-8">Download both apps and start your Vietnamese adventure today</p>
      <div className="flex flex-col md:flex-row gap-6 justify-center">
        <div className="bg-white text-black rounded-xl p-6 shadow-md">
          <img src="/images/daodia.png" alt="VietFood App" className="mb-4 rounded-lg mx-auto" />
          <h3 className="font-semibold text-lg mb-3">VietFood App</h3>
          <div className="flex gap-4 justify-center">
            <Button variant="contained" sx={{background: "black", color: "white"}}>
              <AppleIcon />
              App Store
            </Button>
            <Button variant="contained" color="success">
              <PlayStoreIcon />
              Play Store
            </Button>
          </div>
        </div>
        <div className="bg-white text-black rounded-xl p-6 shadow-md">
          <img src="/images/airplane.png" alt="VietTravel App" className="mb-4 rounded-lg mx-auto" />
          <h3 className="font-semibold text-lg mb-3">VietTravel App</h3>
          <div className="flex gap-4 justify-center">
            <Button variant="contained" sx={{background: "black", color: "white"}}>
              <AppleIcon />
              App Store
            </Button>
            <Button variant="contained" color="success">
              <PlayStoreIcon />
              Play Store
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}