import { useState } from "react";
import { FaCoins } from "react-icons/fa";
import { FaBolt } from "react-icons/fa6";
import { GiFireRay } from "react-icons/gi";
import { LuSmartphoneCharging } from "react-icons/lu";
import { MdMiscellaneousServices } from "react-icons/md";
import { RiMoneyRupeeCircleFill } from "react-icons/ri";

const ServicesTabs = () => {
  const [rpt, setRpt] = useState(true);
  return (
    <div className="w-full border-b py-2 px-3 border-lineColor flex items-center gap-x-2 whitespace-nowrap overflow-auto">
      <div
        className={`p-2 rounded-[2px] cursor-pointer min-w-[140px] text-center ${
          rpt
            ? "bg-redColor border border-redColor"
            : "bg-white border border-lineColor"
        }`}
        onClick={() => setRpt(!rpt)}
      >
        <div className="flex items-center justify-center mb-2">
          <MdMiscellaneousServices
            className={`text-redColor size-6 ${
              rpt ? "text-white" : "text-redColor"
            }`}
          />
        </div>
        <p
          className={`text-font14 font-medium  ${
            rpt ? "text-white" : "text-textColor"
          }`}
        >
          All Services
        </p>
      </div>
      <div className="border border-lineColor p-2 rounded-[2px] cursor-pointer min-w-[140px] text-center">
        <div className="flex items-center justify-center mb-2">
          <FaBolt className="text-redColor size-6" />
        </div>
        <p className="text-font14 font-medium text-textColor">
          {" "}
          TCPL ELECTRICITY
        </p>
      </div>
      <div className="border border-lineColor p-2 rounded-[2px] cursor-pointer min-w-[140px] text-center">
        <div className="flex items-center justify-center mb-2">
          <GiFireRay className="text-redColor size-6 " />
        </div>
        <p className="text-font14 font-medium text-textColor">TCPL GAS</p>
      </div>
      <div className="border border-lineColor p-2 rounded-[2px] cursor-pointer min-w-[140px] text-center">
        <div className="flex items-center justify-center mb-2">
          <RiMoneyRupeeCircleFill className="text-redColor size-6 " />
        </div>
        <p className="text-font14 font-medium text-textColor">Money Transfer</p>
      </div>
      <div className="border border-lineColor p-2 rounded-[2px] cursor-pointer min-w-[140px] text-center">
        <div className="flex items-center justify-center mb-2">
          <LuSmartphoneCharging className="text-redColor size-6 " />
        </div>
        <p className="text-font14 font-medium text-textColor">TCPL RECHARGE</p>
      </div>
      <div className="border border-lineColor p-2 rounded-[2px] cursor-pointer min-w-[140px] text-center">
        <div className="flex items-center justify-center mb-2">
          <FaCoins className="text-redColor size-6 " />
        </div>
        <p className="text-font14 font-medium text-textColor">TCPL AEPS</p>
      </div>
      <div className="border border-lineColor p-2 rounded-[2px] cursor-pointer min-w-[140px] text-center">
        <div className="flex items-center justify-center mb-2">
          <FaCoins className="text-redColor size-6 " />
        </div>
        <p className="text-font14 font-medium text-textColor">BBPS</p>
      </div>
    </div>
  );
};

export default ServicesTabs;
