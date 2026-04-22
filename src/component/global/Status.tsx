"use client";
import React from "react";

export const Status = ({
  status,
  active,
  inactive,
  className,
}: {
  status: string;
  active?: boolean;
  inactive?: boolean;
  className?: string;
}) => {
  const bgColor = active
    ? "bg-greenColor"
    : inactive
    ? "bg-lightRed"
    : status === "APPROVED"
    ? "bg-[#4EA482]"
    : status === "PENDING"
    ? "bg-[#FF9500]"
    : status === "SUCCESS"
    ? "bg-[#34C759]"
    : status === "FAILED"
    ? "bg-[#FF3B30]"
    : status === "IN POGRESS"
    ? "bg-[#FF9500]"
    : status === "REVERSED"
    ? "bg-[#BFBFBF]"
    : "bg-[#e55642]"; // fallback

  return (
    <div
      className={`text-white text-font13 px-2 py-1 rounded-[5px] w-full max-w-[110px]${className} capitalize text-center ${bgColor}`}
    >
      {status}
    </div>
  );
};
