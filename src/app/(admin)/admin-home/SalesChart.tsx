"use client";
import Image from "next/image";
import React from "react";
import chartImg from "@/img/saleschart.svg";

const SalesChart = () => {
  return (
    <div className="border border-lineColor mb-3 w-full shadow-lg">
      <Image src={chartImg} width={0} height={0} alt="" />
    </div>
  );
};

export default SalesChart;
