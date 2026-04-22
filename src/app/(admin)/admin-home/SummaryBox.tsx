"use client";
import React from "react";

interface TotalDownlineStats {
  super_distributor: number;
  master_distributor: number;
  retailer: number;
  distributor: number;
}
const SummaryBox = ({
  totalDownline,
}: {
  totalDownline: TotalDownlineStats;
}) => {
  const summaryArray = [
    {
      summaryName: "Super Distributor",
      letters: totalDownline?.super_distributor,
      className: "border border-redColor bg-redColor",
    },
    {
      summaryName: "Master Distributor",
      letters: totalDownline?.master_distributor,
      className: "border border-[#FF3B30] bg-[#FF3B30]",
    },
    {
      summaryName: "Distributor",
      letters: totalDownline?.distributor,
      className: "border border-[#FF9500] bg-[#FF9500]",
    },
    {
      summaryName: "Retailer",
      letters: totalDownline?.retailer,
      className: "border border-[#34C759] bg-[#34C759]",
    },
  ];

  return (
    <>
      {summaryArray?.map((item, index) => (
        <div
          key={index}
          className={`w-full rounded-sm p-3 mb-2 lg:mb-0 shadow-md ${item.className}`}
        >
          <p className="text-white text-font14 font-normal flex items-center">
            <span className="text-font23 leading-[33px] text-white font-semibold me-2">
              -
            </span>
            {item.summaryName}
          </p>
          <p className="text-white text-font20 font-semibold">
            {item.letters || 0}
          </p>
        </div>
      ))}
    </>
  );
};

export default SummaryBox;
