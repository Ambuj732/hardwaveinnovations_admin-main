import { useRouter } from "next/navigation";
import React from "react";
import { RiArrowGoBackFill } from "react-icons/ri";

const BoardingHeader = () => {
  const router = useRouter();
  return (
    <div className="w-full border-b border-lineColor px-2 md:px-3 py-[6px] flex justify-between items-center bg-white">
      <div className="relative flex items-center gap-x-3">
        <button
          type="button"
          onClick={() => router.push("/admin-users")}
          className="bg-white p-[9px] border border-lineColor uppercase rounded-[2px] font-normal md:block "
        >
          <RiArrowGoBackFill className="size-4 text-redColor font-medium" />
        </button>
        <div className="relative">
          <div className="mb-1 w-full hidden md:block">
            <ul className="flex items-center justify-start">
              <li className="text-font12 font-normal text-textColor capitalize">
                Users /
              </li>

              <li className="text-font12 font-normal text-redColor capitalize">
                Users List
              </li>
            </ul>
          </div>
          <h5 className="text-font16 text-textColor font-semibold uppercase">
            Create Downline
          </h5>
        </div>
      </div>
      <div className="relative flex items-center gap-x-2">
        {/* <button type="button" className="redBtn">
          cancel
        </button> */}

        <button type="submit" className="redBtn">
          submit
        </button>
      </div>
    </div>
  );
};

export default BoardingHeader;
