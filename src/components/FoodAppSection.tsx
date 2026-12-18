import React from "react";
import { Chip } from "@mui/material";
import RestaurantIcon from "@mui/icons-material/Restaurant";

export default function FoodAppSection() {
  return (
    <div id="food" className="py-16 px-8 flex flex-col lg:flex-row items-center container mx-auto">
      <div className="max-w-md">
        <h2 className="text-2xl font-bold flex items-center gap-2 mb-4">
          <RestaurantIcon color="primary" /> EnjoyVN Food
        </h2>
        <p className="mb-4">
          Discover authentic Vietnamese cuisine from street food to fine dining.
          Find the best local restaurants and food experiences across Vietnam.
        </p>
        <Chip label="Coming soon" color="primary" variant="outlined" />
      </div>
      <div className="grid grid-cols-2 gap-4 mt-8 lg:mt-0 lg:ml-12">
        <img width={300} height={300} src="/images/amthuc.jpg" alt="Spring Rolls" className="image-hover rounded-xl shadow-lg" />
        <img width={300} height={300} src="/images/coffee.jpg" alt="Vietnamese Coffee" className="image-hover rounded-xl shadow-lg" />
        <img width={300} height={300} src="/images/img.png" alt="Bun Bo Hue" className="image-hover rounded-xl shadow-lg" />
        <img width={300} height={300} src="/images/pho-2.jpg" alt="Street Market" className="image-hover rounded-xl shadow-lg" />
      </div>
    </div>
  );
}
