"use client";
import React from "react";
const CustomerInfo = () => {
  return (
    <div className="w-full flex justify-between px-3 py-2 gap-x-5 border-b border-lineColor">
      <div className="relative">
        <div className="relative flex items-center gap-x-1.5 mb-[2px]">
          <p className="text-textColor text-[11px] md:text-font14 font-normal capitalize">
            Customer name :
          </p>
          <p className="text-redColor text-[11px] md:text-font14 font-semibold capitalize">
            jitendra patel
          </p>
        </div>
        <div className="relative flex items-center gap-x-1.5">
          <p className="text-textColor text-[11px] md:text-font14 font-normal capitalize">
            Contact number :
          </p>
          <p className="text-redColor text-[11px] md:text-font14 font-semibold capitalize">
            8655228475
          </p>
        </div>
      </div>
      <div className="relative">
        <div className="relative flex items-center gap-x-1.5 mb-[2px]">
          <p className="text-textColor text-[11px] md:text-font14 font-normal capitalize">
            Address :
          </p>
          <p className="text-redColor text-[11px] md:text-font14 font-semibold capitalize">
            surat
          </p>
        </div>
        <div className="relative flex items-center gap-x-1.5">
          <p className="text-textColor text-[11px] md:text-font14 font-normal capitalize">
            Zip Code :
          </p>
          <p className="text-redColor text-[11px] md:text-font14 font-semibold capitalize">
            424206
          </p>
        </div>
      </div>
    </div>
  );
};

export default CustomerInfo;
