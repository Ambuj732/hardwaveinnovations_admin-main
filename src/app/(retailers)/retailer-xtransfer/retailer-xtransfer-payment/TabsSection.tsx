"use client";
import React, { useState } from "react";
import { FaUniversity } from "react-icons/fa";
import { IoIosRefresh } from "react-icons/io";

const TabsSection = () => {
  const [activeTab, setActiveTab] = useState<"beneficiary" | "transaction">(
    "beneficiary"
  );
  return (
    <div className="border-b border-lineColor w-full md:flex items-center justify-between">
      <div className="relative flex items-center">
        <div
          className={`px-3 py-2  text-font14 uppercase font-medium cursor-pointer border-e border-lineColor ${
            activeTab === "beneficiary"
              ? "bg-redColor text-white"
              : "bg-blue text-textColor"
          }`}
          onClick={() => setActiveTab("beneficiary")}
        >
          Beneficiary list
        </div>
        <div
          className={`px-3 py-2 text-font14 uppercase font-medium cursor-pointer border-e border-lineColor ${
            activeTab === "transaction"
              ? "bg-redColor text-white"
              : "bg-blue text-textColor"
          }`}
          onClick={() => setActiveTab("transaction")}
        >
          Past transaction List
        </div>
      </div>
      <div className="flex items-center justify-between border-t md:border-0 border-lineColor md:justify-end gap-x-3">
        <button
          type="button"
          className="bg-redColor cursor-pointer p-1.5 flex items-center md:rounded-[3px]"
        >
          <IoIosRefresh className="text-white size-5" />
        </button>
        <button
          type="button"
          className="redBtn !rounded-[0px] flex items-center gap-x-1.5 !w-auto"
          //   onClick={OnBeneficiary}
        >
          <span>
            <FaUniversity className="text-white size-5" />
          </span>
          ADd Beneficiary
        </button>
      </div>
    </div>
  );
};

export default TabsSection;
