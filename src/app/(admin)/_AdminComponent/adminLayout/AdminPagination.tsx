import React from "react";
import { AiFillFastBackward, AiFillFastForward } from "react-icons/ai";
import { BiSkipNext, BiSkipPrevious } from "react-icons/bi";

interface Props {
  totalPages: number;
  pageNumber: number;
  setPageNumber: React.Dispatch<React.SetStateAction<number>>;
  page_size: number;
  totalcount: number;
}

const AdminPagination = ({
  totalPages,
  pageNumber,
  setPageNumber,
  page_size,
  totalcount,
}: Props) => {

  return (
    <div className="flex justify-between items-center border-x-0 border-t border-lineColor px-2 md:px-3 py-1 bg-white">
      <div className="sm:block sm:opacity-100 text-start hidden">
        <p className="text-font14 font-normal text-textColor py-2">
          Showing {totalcount > page_size ? page_size : totalcount} of{" "}
          {totalcount} results
        </p>
      </div>
      {totalcount > 2 && (
        <div className="flex justify-end items-center gap-2 min-h-[37px]">
          <button
            type="button"
            className="bg-redColor rounded-full cursor-pointer text-white py-1 px-1 inline-flex justify-center items-center gap-x-1.5 text-small hover:bg-darkBlack focus:outline-none focus:bg-darkBlack h-[30px] w-[30px]"
            onClick={() => setPageNumber(1)}
            disabled={pageNumber === 1}
          >
            <AiFillFastBackward className="text-white text-font15 font-medium" />
          </button>
          <button
            onClick={() => setPageNumber(pageNumber - 1)}
            disabled={pageNumber === 1}
            className="bg-redColor rounded-full cursor-pointer text-white py-1 px-1 inline-flex justify-center items-center gap-x-1.5 text-small hover:bg-darkBlack focus:outline-none focus:bg-darkBlack h-[30px] w-[30px]"
          >
            <BiSkipPrevious className="text-white text-font15 font-medium" />
          </button>
          <div className="px-1 py-1 rounded-full border border-lineColor  bg-textColor/10 text-textColor flex justify-center items-center hover:bg-redColor hover:text-white font-medium text-font14 focus:outline-none cursor-default  h-[30px] w-[30px]">
            {pageNumber}
          </div>
          <button
            onClick={() => setPageNumber(pageNumber + 1)}
            disabled={pageNumber === totalPages || pageNumber >= totalPages}
            className="bg-redColor rounded-full cursor-pointer text-white py-1 px-1 inline-flex justify-center items-center gap-x-1.5 text-small hover:bg-darkBlack focus:outline-none focus:bg-darkBlack h-[30px] w-[30px]"
          >
            <BiSkipNext className="text-white text-font15 font-medium " />
          </button>
          <button
            className="bg-redColor rounded-full cursor-pointer text-white py-1 px-1 inline-flex justify-center items-center gap-x-1.5 text-small hover:bg-darkBlack focus:outline-none focus:bg-darkBlack h-[30px] w-[30px]"
            onClick={() => setPageNumber(totalPages)}
            disabled={pageNumber === totalPages}
          >
            <AiFillFastForward className=" text-white text-font15 font-medium" />
          </button>
        </div>
      )}
    </div>
  );
};

export default AdminPagination;
