import Image from "next/image";
import React from "react";
import icon from "@/img/search.svg";

const TableSearch = ({
  setTableSearch,
}: {
  setTableSearch: React.Dispatch<React.SetStateAction<string>>;
}) => {
  return (
    <>
      <div className="flex justify-center items-center h-[35px] border border-grayBorder overflow-hidden w-full md:w-[250px] bg-white shadow-lg">
        <input
          type="search"
          placeholder="search....."
          // value={tableSearch}
          onChange={(e) => {
            setTableSearch(String(e.target.value));
          }}
          // className="focus:outline-none appearance-none border-0 !py-0 text-font12 w-[180px]"
          className="py-[6px] px-2 text-font13 border-0 font-medium focus:outline-0 text-textColor w-full  focus:ring-0"
        />
        <div className="pr-3">
          <Image src={icon} width={0} height={0} alt="" className="size-6" />
        </div>
      </div>
    </>
  );
};

export default TableSearch;
