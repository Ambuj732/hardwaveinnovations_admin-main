"use client";
import moveIcon from "@/img/moveIcon.png";
import Image from "next/image";
import { useState } from "react";
import { IoMdEye } from "react-icons/io";
import { IoEyeOffSharp } from "react-icons/io5";

interface Props {
  title: string;
  TotalAmount: string;
  OnWalletModal?: () => void;
  buttonIcon: boolean;
}
const WalletCard = ({
  title,
  TotalAmount,
  OnWalletModal,
  buttonIcon,
}: Props) => {
  const [BalanceEye, setBalanceEye] = useState(false);
  return (
    <div className="w-full bg-white border border-lineColor mb-4 rounded-[5px] shadow-lg cursor-pointer overflow-hidden">
      <div className="flex items-center justify-between w-full border-b border-lineColor bg-lightgray py-2 px-2 md:px-3">
        <div className="flex gap-x-2 items-center w-full">
          <h6 className="text-textColor capitalize text-font14 font-semibold">
            {title}
          </h6>
          <div
            className="max-w-[26px] w-full h-[26px] bg-redColor rounded-full flex items-center justify-center"
            onClick={() => setBalanceEye(!BalanceEye)}
          >
            {BalanceEye ? (
              <IoMdEye className="text-white size-4" />
            ) : (
              <IoEyeOffSharp className="text-white size-4" />
            )}
          </div>
        </div>
        {buttonIcon && (
          <div className="relative w-full flex justify-end">
            <button
              type="button"
              className="bg-redColor px-1 cursor-pointer py-1 text-white text-font13 capitalize flex items-center gap-x-1.5 rounded-[3px] hover:bg-textColor transition-all duration-300 ease-in"
              onClick={OnWalletModal}
            >
              <Image
                src={moveIcon}
                width={0}
                height={0}
                alt=""
                className="max-w-[25px] w-full"
              />
              Move to main
            </button>
          </div>
        )}
      </div>
      <div className="w-full px-3 py-[10px]">
        <p className="text-textColor text-font15 font-semibold capitalize">
          {BalanceEye ? "₹" + TotalAmount : "*****"}
        </p>
      </div>
    </div>
  );
};

export default WalletCard;
