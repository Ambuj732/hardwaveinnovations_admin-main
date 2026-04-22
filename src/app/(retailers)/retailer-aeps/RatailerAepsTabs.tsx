"use client";
import React, { useState } from "react";

const RatailerAepsTabs = () => {
  const [retailerTabs, setRetailerTabs] = useState("Mini Statement");
  return (
    <div className="flex items-center whitespace-nowrap overflow-auto  w-full border-b border-lineColor">
      <div
        className={`w-full px-3 py-2 text-font14 border-e border-lineColor font-normal capitalize text-center cursor-pointer ${
          retailerTabs === "Mini Statement"
            ? "bg-redColor text-white"
            : "bg-white text-textColor"
        }`}
        onClick={() => setRetailerTabs("Mini Statement")}
      >
        Mini Statement
      </div>
      <div
        className={`w-full px-3 py-2 border-e border-lineColor text-font14 font-normal capitalize text-center cursor-pointer ${
          retailerTabs === "Balance Enquiry"
            ? "bg-redColor text-white"
            : "bg-white text-textColor"
        }`}
        onClick={() => setRetailerTabs("Balance Enquiry")}
      >
        Balance Enquiry
      </div>
      <div
        className={`w-full px-3 py-2   text-font14 font-normal capitalize text-center cursor-pointer ${
          retailerTabs === "Cash Withdrawal"
            ? "bg-redColor text-white"
            : "bg-white text-textColor"
        }`}
        onClick={() => setRetailerTabs("Cash Withdrawal")}
      >
        Cash Withdrawal
      </div>
    </div>
  );
};

export default RatailerAepsTabs;
