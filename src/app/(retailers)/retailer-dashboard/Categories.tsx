"use client";
import Image from "next/image";
import React from "react";
import CategoriesImg from "@/img/retailercategories.png";

const Categories = () => {
  return (
    <div className="w-full border border-lineColor shadow-xl mb-3 h-[400px] overflow-hidden">
      <p className="text-textColor font-semibold px-3 mb-2 py-2 text-font16 capitalize border-b border-lineColor">
        Categories
      </p>
      <div className="w-full p-5">
        <Image src={CategoriesImg} width={0} height={0} alt="" />
      </div>
    </div>
  );
};

export default Categories;
