import React from "react";
import { AiFillFastBackward, AiFillFastForward } from "react-icons/ai";
import { BiSkipNext, BiSkipPrevious } from "react-icons/bi";

const Pagination = () => {
  return (
    <div className="flex justify-between items-center border-x-0 border-t border-lineColor px-2 md:px-3 py-1 bg-white">
      <div className="sm:block sm:opacity-100 text-start hidden">
        <p className="text-font14 font-normal text-textColor py-2">
          Showing 1 to 10 of results
        </p>
      </div>
      <div className="flex justify-end items-center gap-2 min-h-[37px]">
        <button
          type="button"
          className="bg-redColor rounded-full cursor-pointer text-white py-1 px-1 inline-flex justify-center items-center gap-x-1.5 text-small hover:bg-darkBlack focus:outline-none focus:bg-darkBlack h-[30px] w-[30px] "
        >
          <AiFillFastBackward className="text-white text-font15 font-medium" />
        </button>
        <button className="bg-redColor rounded-full cursor-pointer text-white py-1 px-1 inline-flex justify-center items-center gap-x-1.5 text-small hover:bg-darkBlack focus:outline-none focus:bg-darkBlack h-[30px] w-[30px] ">
          <BiSkipPrevious className="text-white text-font18 font-medium" />
        </button>
        <div className="px-1 py-1 rounded-full border border-lineColor  bg-textColor/10 text-textColor flex justify-center items-center hover:bg-redColor hover:text-white font-medium text-font14 focus:outline-none cursor-default  h-[30px] w-[30px]">
          1
        </div>
        <button className="bg-redColor rounded-full cursor-pointer text-white py-1 px-1 inline-flex justify-center items-center gap-x-1.5 text-small hover:bg-darkBlack focus:outline-none focus:bg-darkBlack h-[30px] w-[30px] ">
          <BiSkipNext className="text-white text-font15 font-medium " />
        </button>
        <button className="bg-redColor rounded-full cursor-pointer text-white py-1 px-1 inline-flex justify-center items-center gap-x-1.5 text-small hover:bg-darkBlack focus:outline-none focus:bg-darkBlack h-[30px] w-[30px] ">
          <AiFillFastForward className=" text-white text-font15 font-medium" />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
