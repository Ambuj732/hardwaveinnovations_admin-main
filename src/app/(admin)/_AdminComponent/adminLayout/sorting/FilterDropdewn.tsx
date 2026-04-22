"use client";
import React, { useRef, useState } from "react";
import { IoMdArrowDropdown } from "react-icons/io";
import { RiArrowUpSFill } from "react-icons/ri";
import { useOnClickOutside } from "usehooks-ts";

function FilterDropdewn({
  filterOption,
  filterItem,
  setFilteritem,
}: {
  filterOption: string[];
  filterItem: string;
  setFilteritem: React.Dispatch<React.SetStateAction<string>>;
}) {
  const [filterDropdewn, setFilterDropdewn] = useState("");

  const handelSelect = () => {
    if (filterDropdewn === "isFilter") {
      setFilterDropdewn("");
    } else {
      setFilterDropdewn("isFilter");
    }
  };
  const filterdropdown = useRef<HTMLDivElement>(null);
  const handleClickOutside = () => {
    setFilterDropdewn("");
  };

  useOnClickOutside(
    filterdropdown as React.RefObject<HTMLElement>,
    handleClickOutside
  );

  // useOutsideClick(filterdropdown, () => {
  //   setFilterDropdewn("");
  // });
  return (
    <div ref={filterdropdown}>
      <button
        type="button"
        className="relative py-[6px]  border border-grayBorder min-w-[180px]"
        onClick={handelSelect}
      >
        <div className="flex justify-between items-center px-2 ">
          <p className="font-medium text-font14 me-[6px] text-textColor ">
            {filterItem}
          </p>
          {filterDropdewn === "isFilter" ? (
            <RiArrowUpSFill stroke="white" className="size-5 text-redColor" />
          ) : (
            <IoMdArrowDropdown
              stroke="white"
              className="size-5 text-redColor"
            />
          )}
        </div>
        {filterDropdewn === "isFilter" && (
          <div
            className="absolute top-[33px] w-full bg-white drop-shadow-xl border border-lineColor left-0 right-0 z-50"
          >
            <ul className="m-0 p-0 bg-white border border-grayBorder rounded-[4px]">
              {filterOption.map(
                (item: string, index: number, array: string[]) => (
                  <li
                    key={item}
                    onClick={() => {
                      setFilteritem(item);
                    }}
                    className={`block ${array.length - 1 === index ? "" : "border-b"
                      } text-left border-grayBorder px-2 hover:bg-tableHover hover text-font13 font-medium uppercase text-textColor  py-[7px]`}
                  >
                    {item}
                  </li>
                )
              )}
            </ul>
          </div>
        )}
      </button>
    </div>
  );
}

export default FilterDropdewn;
