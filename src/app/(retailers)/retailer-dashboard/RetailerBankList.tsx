"use client";
import Image from "next/image";
import React from "react";
import CategoriesImg from "@/img/retailercategories.png";
import { useRouter } from "next/navigation";

const RetailerBankList = () => {
  const router = useRouter();
  return (
    <div className="w-full border border-lineColor shadow-xl mb-3 h-[400px] overflow-hidden">
      <p className="text-textColor font-semibold px-3 mb-2 py-2 text-font16 capitalize border-b border-lineColor flex items-center justify-between">
        Bank List
        <span
          className="text-redColor capitalize text-font15 underline underline-offset-4 cursor-pointer"
          onClick={() => router.push("/retailer-banks")}
        >
          view all
        </span>
      </p>
      <div className="w-full p-5">
        <Image src={CategoriesImg} width={0} height={0} alt="" />
      </div>
    </div>
  );
};

export default RetailerBankList;
