import React from "react";
import { TbRefresh } from "react-icons/tb";
const CheckStatus = ({ disabled }: { disabled?: boolean }) => {
  return (
    <div
      className={`w-[27px] h-[27px]  flex items-center justify-center rounded-full  ${
        disabled
          ? "bg-darkGray cursor-not-allowed"
          : "bg-redColor cursor-pointer"
      }`}
    >
      <TbRefresh className="text-white size-4 " />
    </div>
  );
};

export default CheckStatus;
