"use client";
import React from "react";
import { FaFilter } from "react-icons/fa6";

const FilterButton = ({
  filterButtonClick,
}: {
  filterButtonClick: () => void;
}) => {
  return (
    <>
      <button
        type="button"
        className="!w-fit !py-[11px] relative px-3 h-[35px] border border-grayBorder bg-white"
        onClick={() => filterButtonClick()}
      >
        <div className="flex justify-center items-center ">
          <FaFilter className="size-3 text-redColor" />
        </div>
      </button>
    </>
  );
};

export default FilterButton;
