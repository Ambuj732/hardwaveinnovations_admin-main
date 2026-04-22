"use client";
import React, { useCallback, useRef, useState } from "react";
import { TiArrowSortedDown, TiArrowSortedUp } from "react-icons/ti";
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
  const [filterDateValue, setFilterDateValue] = useState("day");

  const handelPageSize = useCallback(() => {
    if (actionPage === "date") {
      setActionPage("");
    } else {
      setActionPage("date");
    }
  }, [setActionPage, actionPage]);
  const pagenumber = useRef<HTMLDivElement>(null);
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
        type="button"
        className="max-w-[135px] w-full !py-[5px] h-full px-[10px] border border-lineColor relative cursor-pointer"
        onClick={handelPageSize}
      >
        <div className="flex justify-between items-center">
          <p className="font-normal text-font14 uppercase text-textColor">
            {filterDateValue}
          </p>
          {actionPage === "date" ? (
            <TiArrowSortedUp className="text-redColor size-5" />
          ) : (
            <TiArrowSortedDown className="text-redColor size-5" />
          )}
        </div>
        {actionPage === "date" && (
          <div
            className="absolute top-[33px] w-full bg-white drop-shadow-xl border border-lineColor left-0 right-0 z-50"
            ref={pagenumber}
          >
            <ul>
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
                    className={`${
                      array.length - 1 === index ? "" : "border-b"
                    } block border-b border-lineColor text-start px-3 font-normal uppercase whitespace-nowrap text-font14 text-textColor py-[6px] hover:bg-grayColor/50`}
                    // onClick={() => {
                    //   setSelectedValue1(option.value);
                    //   setSelectedHeaderMenu1("");
                    // }}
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
