"use client";
import Image from "next/image";
import React from "react";
import check from "@/img/dmtCheck.svg";
interface VerifiedCardsProps {
  OnKyc?: () => void;
}
const VerifiedCards = ({ OnKyc }: VerifiedCardsProps) => {
  return (
    <>
      <div className="bg-lightRed rounded-md mb-2 md:mb-0 p-3 xl:p-5 text-center border border-lineColor">
        <h3 className="text-font18 font-bold text-white uppercase mb-1 text-center">
          DMT (F)
        </h3>
        <p className="text-font14 font-normal text-white mb-2">
          Register now and unlock your limit.
        </p>
        <button
          type="button"
          className="border border-white px-4 py-[6px] rounded-[5px] text-white text-font14 uppercase font-medium cursor-pointer"
          onClick={OnKyc}
        >
          Register now
        </button>
      </div>
      <div className="bg-darkGray rounded-md mb-2 md:mb-0 p-3 xl:p-5 text-start border border-lineColor relative">
        <div className="relative">
          <h3 className="text-font18 font-bold text-white uppercase mb-1">
            DMT (N)
          </h3>
          <p className="text-font14 font-normal text-white">
            Use Limit : <span className="ms-1"> ₹0.00</span>
          </p>
          <p className="text-font14 font-normal text-white">
            Available Limit : <span className="ms-1"> ₹0.00</span>
          </p>
          <p className="text-font14 font-normal text-white">
            Name : <span className="ms-1"> arun more</span>
          </p>
        </div>
        <div className="absolute top-3 right-4">
          <Image
            src={check}
            width={0}
            height={0}
            alt=""
            className="max-w-[35px] xl:max-w-[45px] w-full"
          />
        </div>
      </div>
      <div className="bg-darkGray rounded-md mb-2 md:mb-0 p-3 xl:p-5 text-start border border-lineColor relative">
        <div className="relative">
          <h3 className="text-font18 font-bold text-white uppercase mb-1">
            DMT (A)
          </h3>
          <p className="text-font14 font-normal text-white">
            Use Limit : <span className="ms-1"> ₹0.00</span>
          </p>
          <p className="text-font14 font-normal text-white">
            Available Limit : <span className="ms-1"> ₹0.00</span>
          </p>
          <p className="text-font14 font-normal text-white">
            Name : <span className="ms-1"> arun more</span>
          </p>
        </div>
        <div className="absolute top-3 right-4">
          <Image
            src={check}
            width={0}
            height={0}
            alt=""
            className="max-w-[35px] xl:max-w-[45px] w-full"
          />
        </div>
      </div>
    </>
  );
};

export default VerifiedCards;
