"use client";
import useDistributorGetData from "@/hooks/DistributorHooks/useDistributorGetData";
import { useRouter } from "next/navigation";
import React from "react";
import { BsBank2, BsDot } from "react-icons/bs";

const BankCard = ({
  bank,
}: {
  bank: {
    bank_name: string;
    ifsc_code: string;
    account_type: string;
    branch_name: string;
    account_number: string;
    rbd_status: string;
  };
}) => {
  const details = [
    bank.ifsc_code,
    bank.account_type,
    bank.branch_name,
    bank.account_number,
    bank.rbd_status,
  ];

  return (
    <div className="border border-grayBorder grid-cols-2 grid divide-x divide-y divide-border">
      <div className="flex items-center gap-2 p-2">
        <BsBank2 className="text-font14 text-redColor" />
        <p className="text-textColor text-font12">{bank.bank_name}</p>
      </div>
      {details.map((item, idx) => (
        <div key={idx} className="flex items-center gap-2 p-2">
          <BsDot className="text-font14 text-redColor" />
          <p className="text-textColor text-font12">{item}</p>
        </div>
      ))}
    </div>
  );
};

const BankList = () => {
  const router = useRouter();
  const { allData } = useDistributorGetData({
    URL: "admin_hub/distributor/bank/details/",
  });
  return (
    <div className="w-full h-full border border-grayBorder shadow-lg drop-shadow-lg p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base sm:text-lg font-semibold mb-4">Bank List</h2>
        <div
          className="text-redColor cursor-pointer underline uppercase"
          onClick={() => {
            router.push("/distributor-banks");
          }}
        >
          view all
        </div>
      </div>
      <div className="space-y-2 gird h-[370px] overflow-auto horizontal-scroll">
        {allData?.map((bank, index) => (
          <BankCard key={index + 1} bank={bank} />
        ))}
      </div>
    </div>
  );
};

export default BankList;
