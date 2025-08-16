import React from "react";
import { Button } from "@mui/material";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import DownloadIcon from '@mui/icons-material/Download';

export default function TravelAppSection() {
  return (
    <div className="py-16 px-8 flex flex-col lg:flex-row items-center bg-gray-50 container mx-auto">
      <div className="grid grid-cols-2 gap-4 mb-8 lg:mb-0 lg:mr-12">
        <img src="/images/ruongbacthang.jpg" alt="Sunset" className="rounded-xl shadow-lg" />
        <img src="/images/canhdong.jpg" alt="Temple" className="rounded-xl shadow-lg" />
        <img src="/images/thacnuoc.jpg" alt="Boats" className="rounded-xl shadow-lg" />
        <img src="/images/phuquoc.jpg" alt="Saigon" className="rounded-xl shadow-lg" />
      </div>
      <div className="max-w-md">
        <h2 className="text-2xl font-bold flex items-center gap-2 mb-4">
          <FlightTakeoffIcon color="success" /> VietTravel App
        </h2>
        <p className="mb-4">
          Explore Vietnam's stunning landscapes, rich culture, and hidden gems. 
          Plan your perfect journey with insider tips and local guides.
        </p>
        <ul className="list-disc pl-6 mb-4 text-gray-700">
          <li>Detailed travel guides</li>
          <li>Offline maps & navigation</li>
          <li>Local experiences booking</li>
        </ul>
        <Button variant="contained" color="primary" startIcon={<DownloadIcon />}>Download Travel App</Button>
      </div>
    </div>
  );
}