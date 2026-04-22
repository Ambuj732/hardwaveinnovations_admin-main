"use client";
import React, { useCallback, useRef, useState } from "react";
import { IoMdArrowDropdown } from "react-icons/io";
import { RiArrowUpSFill } from "react-icons/ri";
import { useOnClickOutside } from "usehooks-ts";
function DateSelect({
  setDateSelect,
  setPage_size,
  setTableSearch,
  setPageNumber,
  setFilterData,
}: {
  setDateSelect: React.Dispatch<React.SetStateAction<string>>;
  setPage_size: React.Dispatch<React.SetStateAction<number>>;
  setTableSearch: React.Dispatch<React.SetStateAction<string>>;
  setPageNumber: React.Dispatch<React.SetStateAction<number>>;
  setFilterData: React.Dispatch<
    React.SetStateAction<{
      fromDate: Date | null;
      toDate: Date | null;
      start_date: Date | null;
      end_date: Date | null;
    }>
  >;
}) {
  // const { actionPage,  } = Globalcontext();
  const [actionPage, setActionPage] = useState("");

  const [filterDateValue, setFilterDateValue] = useState("Select Date");

  const handelPageSize = useCallback(() => {
    if (actionPage === "date") {
      setActionPage("");
    } else {
      setActionPage("date");
    }
  }, [setActionPage, actionPage]);
  const pagenumber = useRef<HTMLButtonElement>(null);
  const handleClickOutside = () => {
    setActionPage("");
  };
  useOnClickOutside(
    pagenumber as React.RefObject<HTMLElement>,
    handleClickOutside
  );
  return (
    <>
      <button
        ref={pagenumber}
        onClick={handelPageSize}
        type="button"
        className="relative min-w-[130px] w-full py-[4px] border border-grayBorder bg-white lg:shadow-lg"
      >
        <div className="flex justify-between items-center px-2">
          <p className="font-medium text-font14 me-[6px] text-textColor uppercase">
            {filterDateValue}
          </p>
          {actionPage === "date" ? (
            <RiArrowUpSFill stroke="white" className="size-5 text-redColor" />
          ) : (
            <IoMdArrowDropdown
              stroke="white"
              className="size-5 text-redColor"
            />
          )}
        </div>
        {actionPage === "date" && (
          <div
            className="absolute top-[36px] w-full left-0 right-0  bg-white shadow-lg drop-shadow-xl"
            style={{ zIndex: "2" }}
          >
            <ul className="m-0 p-0 bg-white border border-grayBorder">
              {[
                { value: "Select Date", label: "Select Date" },
                { value: "today", label: "Today" },
                { value: "weekly", label: "Last 7 days" },
                { value: "monthly", label: "Last 30 days" },
              ].map(
                (
                  item: { value: string; label: string },
                  index: number,
                  array: { value: string; label: string }[]
                ) => (
                  <li
                    key={item.value}
                    onClick={(e) => {
                      e.stopPropagation();
                      setDateSelect(item.value);
                      setFilterDateValue(item.label);
                      setPage_size(20);
                      setPageNumber(1);
                      setActionPage("");
                      setTableSearch("");
                      setFilterData({
                        start_date: null,
                        end_date: null,
                        fromDate: null,
                        toDate: null,
                      });
                    }}
                    className={`block ${
                      array.length - 1 === index ? "" : "border-b"
                    } text-start border-grayBorder px-2 text-font13 font-medium text-textColor py-[6px] hover:bg-tableHover uppercase`}
                  >
                    {item.label}
                  </li>
                )
              )}
            </ul>
          </div>
        )}
      </button>
    </>
  );
}

export default DateSelect;
