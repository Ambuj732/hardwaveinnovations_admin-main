"use client";
import React from "react";
import transfer from "@/img/transfer.png";
import ask from "@/img/capital_ask.png";
import balance from "@/img/balance.png";
import Image from "next/image";
const QuickAction = ({
  OnTransferModal,
  OnFundModal,
  OnRequest,
}: {
  OnTransferModal: () => void;
  OnFundModal: () => void;
  OnRequest: () => void;
}) => {
  return (
    <div className="w-full border border-lineColor shadow-xl mb-3 ">
      <p className="text-textColor font-semibold px-3 mb-2 py-2 text-font16 capitalize border-b border-lineColor">
        Quick Action
      </p>
      <div className="w-full px-3">
        <div className="grid grid-cols-3 gap-x-2">
          <div
            className="w-full bg-redColor rounded-[3px] shadow-xl mb-3 p-3 text-center min-h-[120px] flex items-center cursor-pointer"
            onClick={OnTransferModal}
          >
            <div className="w-full">
              <Image
                src={transfer}
                width={0}
                height={0}
                alt=""
                className="max-w-[40px] w-full mx-auto flex"
              />
              <div className="text-font13 mt-1 leading-[22px] md:text-font15 md:leading-[23px] capitalize text-white text-center break-words whitespace-normal">
                Quick transfer
              </div>
            </div>
          </div>
          <div
            className="w-full bg-textColor rounded-[3px] shadow-xl mb-3 p-3 text-center min-h-[120px] flex items-center cursor-pointer"
            onClick={OnFundModal}
          >
            <div className="w-full">
              <Image
                src={ask}
                width={0}
                height={0}
                alt=""
                className="max-w-[40px] w-full mx-auto flex"
              />
              <div className="text-font13 mt-1 leading-[22px] bg-textColor md:text-font15 md:leading-[23px] capitalize text-white text-center break-words whitespace-normal">
                capital ask
              </div>
            </div>
          </div>
          <div
            className="w-full bg-textColor rounded-[3px] shadow-xl mb-3 p-3 text-center min-h-[120px] flex items-center cursor-pointer"
            onClick={OnRequest}
          >
            <div className="w-full">
              <Image
                src={balance}
                width={0}
                height={0}
                alt=""
                className="max-w-[40px] w-full mx-auto flex"
              />
              <div className="text-font13 mt-1 leading-[20px] bg-textColor md:text-font15 md:leading-[23px] capitalize text-white text-center break-words whitespace-normal">
                Balance request
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickAction;
