import React from "react";
import { TfiLayoutLineSolid } from "react-icons/tfi";
interface summary {
  bgColor?: string;
  label?: string;
  amount?: string;
}
const RetailerSummaryBox = ({ bgColor, label, amount }: summary) => {
  return (
    <div
      className={`w-full border border-lineColor mb-3 shadow-xl p-3 ${bgColor}`}
    >
      <div className="flex items-center gap-x-2 w-full mb-3">
        <TfiLayoutLineSolid className="text-white size-5" />
        <h5 className="text-white text-font15 capitalize font-medium">
          {label}
        </h5>
      </div>
      <h4 className="text-white text-font18 font-semibold">₹ {amount}</h4>
    </div>
  );
};

export default RetailerSummaryBox;
