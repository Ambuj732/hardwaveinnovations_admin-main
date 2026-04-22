"use client";
import React from "react";
interface VolumeStats {
  total_balance: number;
  main_balance: number;
  pg_balance: number;
  cashin_balance: number;
  commission_balance: number;
}

const WalletAdmin = ({ volume }: { volume: VolumeStats }) => {
  const walletDataCard = [
    {
      title: "Main Wallet",
      value: volume?.main_balance,
      color: "bg-[#E5F0FF]",
      arrowColor: "text-[#C2272C]",
    },
    {
      title: "PG Balance",
      value: volume?.pg_balance,
      color: "bg-[#FEF4E8]",
      arrowColor: "text-[#F9B448]",
    },
    {
      title: "Cash in",
      value: volume?.cashin_balance,
      color: "bg-[#E7F8F2]",
      arrowColor: "text-[#158360]",
    },
    {
      title: "Commission",
      value: volume?.commission_balance,
      color: "bg-[#EEEAFE]",
      arrowColor: "text-[#6255A2]",
    },
  ];
  return (
    <div className="border border-lineColor mb-3 w-full shadow-lg">
      <div className="flex items-center justify-between w-full border-b border-lineColor py-2 px-3">
        <h5 className=" text-textColor text-font16 font-semibold capitalize">
          Volume
        </h5>
        <h5 className="text-textColor text-font16 font-semibold">
          {volume?.total_balance}
        </h5>
      </div>
      <div className="px-3 py-2 w-full">
        {walletDataCard.map((item, index) => (
          <div
            key={index}
            className={`flex items-center justify-between w-full mb-2  ${item.color} py-[6px] px-2 rounded-[2px]`}
          >
            <p className="text-textColor text-font13 font-medium capitalize flex items-center">
              <span className={` ${item.arrowColor} text-font16 me-1`}>|</span>
              {item.title}
            </p>
            <p className="text-textColor text-font13 font-medium capitalize">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WalletAdmin;
