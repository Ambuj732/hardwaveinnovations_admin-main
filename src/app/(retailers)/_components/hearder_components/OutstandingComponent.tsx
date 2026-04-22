import React from "react";

const OutstandingComponent = () => {
  return (
    <div className="border border-lineColor px-2 py-2 hidden md:flex items-center gap-x-2 shadow-md rounded-[2px] cursor-pointer relative min-w-[120px]">
      <span className="text-redColor text-font14 font-semibold">OS:</span>
      <p className="text-lightRed text-font14 font-semibold">₹ 0.00</p>
    </div>
  );
};

export default OutstandingComponent;
