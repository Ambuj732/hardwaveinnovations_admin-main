"use client";
import React from "react";
import Image from "next/image";
import RetailerDashboardDashWhite from "@/img/RetailerDashboardDashWhite.svg";

export interface TransactionsCardsProps {
  dashboardData: {
    downline_counts: {
      super_distributor: number;
      master_distributor: number;
      distributor: number;
      retailer: number;
    };
  };
}

const TransactionsCards = ({ dashboardData }: TransactionsCardsProps) => {
  // const colorArray = [
  //   { color: "bg-green-400", name: "All Partners", value: "₹999" },
  //   { color: "bg-blue-400", name: "Master Distributor", value: "₹999" },
  //   { color: "bg-red-400", name: "Distributor", value: "₹999" },
  //   { color: "bg-yellow-400", name: "Retailer", value: "₹999" },
  // ];

  return (
    <>
      <div className="w-full grid md:grid-cols-2 gap-4">
        <div className={`w-full p-4 shadow-lg drop-shadow-lg bg-green-400`}>
          <div className="w-full  flex  justify-start gap-2">
            <Image
              src={RetailerDashboardDashWhite}
              alt="RetailerDashboardDashWhite"
              width={200}
              height={200}
              className="w-[20px] h-[20px]"
            />
            <p className="text-white text-font16 font-normal">
              All Partners
            </p>
          </div>
          <div className="text-white text-font24 font-semibold">
            {dashboardData?.downline_counts?.super_distributor ?? 0}
          </div>
        </div>{" "}
        <div className={`w-full p-4 shadow-lg drop-shadow-lg bg-blue-400`}>
          <div className="w-full  flex  justify-start gap-2">
            <Image
              src={RetailerDashboardDashWhite}
              alt="RetailerDashboardDashWhite"
              width={200}
              height={200}
              className="w-[20px] h-[20px]"
            />
            <p className="text-white text-font16 font-normal">
              Master Distributor
            </p>
          </div>
          <div className="text-white text-font24 font-semibold">
            {dashboardData?.downline_counts?.master_distributor ?? 0}
          </div>
        </div>{" "}
        <div className={`w-full p-4 shadow-lg drop-shadow-lg bg-red-400`}>
          <div className="w-full  flex  justify-start gap-2">
            <Image
              src={RetailerDashboardDashWhite}
              alt="RetailerDashboardDashWhite"
              width={200}
              height={200}
              className="w-[20px] h-[20px]"
            />
            <p className="text-white text-font16 font-normal">
              Distributor
            </p>
          </div>
          <div className="text-white text-font24 font-semibold">
            {dashboardData?.downline_counts?.distributor ?? 0}
          </div>
        </div>{" "}
        <div className={`w-full p-4 shadow-lg drop-shadow-lg bg-yellow-400`}>
          <div className="w-full  flex  justify-start gap-2">
            <Image
              src={RetailerDashboardDashWhite}
              alt="RetailerDashboardDashWhite"
              width={200}
              height={200}
              className="w-[20px] h-[20px]"
            />
            <p className="text-white text-font16 font-normal">Retailer</p>
          </div>
          <div className="text-white text-font24 font-semibold">
            {dashboardData?.downline_counts?.retailer ?? 0}
          </div>
        </div>
      </div>
    </>
  );
};

export default TransactionsCards;
