"use client";
import Image from "next/image";
import React from "react";
import chart from "@/img/retailerchart.png";

const RetailerSalesChart = () => {
  return (
    <div className="w-full border border-lineColor shadow-xl mb-3 h-[400px]">
      <p className="text-textColor font-semibold px-3 mb-2 py-2 text-font16 capitalize border-b border-lineColor">
        Sales Chart
      </p>
      <div className="w-full p-4">
        <Image src={chart} width={0} height={0} alt="" />
      </div>
    </div>
  );
};

export default RetailerSalesChart;
