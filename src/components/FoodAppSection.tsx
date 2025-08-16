import React from "react";
import { Button } from "@mui/material";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import DownloadIcon from '@mui/icons-material/Download';

export default function FoodAppSection() {
  return (
    <div className="py-16 px-8 flex flex-col lg:flex-row items-center container mx-auto">
        <div className="max-w-md">
          <h2 className="text-2xl font-bold flex items-center gap-2 mb-4">
            <RestaurantIcon color="error" /> VietFood App
          </h2>
          <p className="mb-4">
            Discover authentic Vietnamese cuisine from street food to fine dining. 
            Find the best local restaurants, recipes, and food experiences across Vietnam.
          </p>
          <ul className="list-disc pl-6 mb-4 text-gray-700">
            <li>Authentic local recipes</li>
            <li>Restaurant recommendations</li>
            <li>Food delivery integration</li>
          </ul>
          <Button variant="contained" color="error" startIcon={<DownloadIcon />}> Download Food App</Button>
        </div>
        <div className="grid grid-cols-2 gap-4 mt-8 lg:mt-0 lg:ml-12">
          <img width={300} height={300} src="/images/amthuc.jpg" alt="Spring Rolls" className="rounded-xl shadow-lg" />
          <img width={300} height={300} src="/images/coffee.jpg" alt="Vietnamese Coffee" className="rounded-xl shadow-lg" />
          <img width={300} height={300} src="/images/img.png" alt="Bun Bo Hue" className="rounded-xl shadow-lg" />
          <img width={300} height={300} src="/images/pho-2.jpg" alt="Street Market" className="rounded-xl shadow-lg" />
        </div>
    </div>
  );
}