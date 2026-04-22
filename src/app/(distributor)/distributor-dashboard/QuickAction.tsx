"use client";
import React from "react";
import Image from "next/image";
import QuicktransferDashboard from "@/img/AddFundRequestDashboard.svg";
import QuickFundRequestDashboard from "@/img/TopUpDashboard.svg";
import { DistributorContext } from "@/context/DistributorContext";

const QuickAction = () => {
  const { setAddFundToggle, setSelectedFundTransaction, setTopUpModal } =
    DistributorContext();
  return (
    <>
      <div className="w-full h-full shadow-lg drop-shadow-lg border border-grayBorder">
        <div className="h-full p-4">
          <p className="text-font16 font-bold ">Quick Action</p>
          <div className="grid grid-cols-2 gap-4 h-[calc(100%-20px)] py-2">
            <div
              className="bg-redColor min-h-full w-full flex items-center justify-center cursor-pointer"
              onClick={() => {
                setSelectedFundTransaction(0);
                setAddFundToggle(true);
              }}
            >
              <div className="flex flex-col items-center">
                <Image
                  src={QuicktransferDashboard}
                  alt="QuicktransferDashboard"
                  width={200}
                  height={200}
                  className="w-[50px] h-[50px]"
                />
                <p className="text-font12 font-bold text-white text-center capitalize">
                  Add Fund Request
                </p>
              </div>
            </div>
            <div
              className="bg-redColor h-full w-full flex items-center justify-center cursor-pointer"
              onClick={() => {
                setTopUpModal(true);
              }}
            >
              <div className="flex flex-col items-center">
                <Image
                  src={QuickFundRequestDashboard}
                  alt="QuickFundRequestDashboard"
                  width={200}
                  height={200}
                  className="w-[50px] h-[50px]"
                />
                <p className="text-font12 font-bold text-white text-center capitalize">
                  Quick Top Up
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default QuickAction;
