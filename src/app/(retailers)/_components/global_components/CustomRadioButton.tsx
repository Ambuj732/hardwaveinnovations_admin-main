"use client";
import Image from "next/image";
import React from "react";
import btn1 from "@/img/btn1.png";
import btn2 from "@/img/btn2.png";
interface RadioProps {
  title?: string;
  amount?: string;
  radio: boolean;
  onchangeRadio?: () => void;
}
const CustomRadioButton = ({
  title,
  amount,
  radio,
  onchangeRadio,
}: RadioProps) => {
  return (
    <div
      className={` p-2 cursor-pointer rounded-[5px] ${
        radio ? "border border-redColor" : "border border-lineColor"
      }`}
      onClick={onchangeRadio}
    >
      <div className="flex items-center gap-x-3">
        {radio ? (
          <Image src={btn1} width={0} height={0} alt="" className="size-4" />
        ) : (
          <Image src={btn2} width={0} height={0} alt="" className="size-4" />
        )}
        <div className="relative">
          <p className="text-textColor font-medium text-font13 capitalize">
            {title}
          </p>
          <p className="text-textColor font-medium text-font13 capitalize">
            ₹ {amount}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CustomRadioButton;
