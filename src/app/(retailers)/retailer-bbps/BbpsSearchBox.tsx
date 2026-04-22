import React from "react";
import searchImg from "@/img/search.svg";
import Image from "next/image";
const BbpsSearchBox = () => {
  return (
    <div className=" border border-lineColor  rounded-[3px] w-full">
      <div className="flex justify-between items-center">
        <input
          type="text"
          placeholder="Search.."
          className="w-full !py-[6px] px-3 pe-0 relative focus:outline-none text-font14 font-normal text-textColor h-full placeholder:text-placeholder/35"
        />
        <button
          type="button"
          className="px-3 h-full bg-white flex justify-center items-center"
        >
          <Image src={searchImg} width={20} height={20} alt="Search" />
        </button>
      </div>
    </div>
  );
};

export default BbpsSearchBox;
