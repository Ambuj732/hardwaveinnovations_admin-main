"use client";
import React, { useCallback, useRef, useState } from "react";
import { TiArrowSortedDown, TiArrowSortedUp } from "react-icons/ti";
import { useOnClickOutside } from "usehooks-ts";
function PageSize({
  page_size,
  setPage_size,
  handelPageSizeSelect,
}: {
  page_size: number;
  setPage_size: React.Dispatch<React.SetStateAction<number>>;
  handelPageSizeSelect: () => void;
}) {
  // const { actionPage,  } = Globalcontext();
  const [actionPage, setActionPage] = useState("");

  const handelPageSize = useCallback(() => {
    if (actionPage === "pagesize") {
      setActionPage("");
    } else {
      setActionPage("pagesize");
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
        className="max-w-[75px] w-full !py-[5px] h-full px-[10px] border border-lineColor relative cursor-pointer"
        onClick={handelPageSize}
      >
        <div className="flex justify-between items-center">
          <p className="font-normal text-font14  text-textColor">{page_size}</p>
          {actionPage === "pagesize" ? (
            <TiArrowSortedUp className="text-redColor size-5" />
          ) : (
            <TiArrowSortedDown className="text-redColor size-5" />
          )}
        </div>
        {actionPage === "pagesize" && (
          <div
            className="absolute top-[33px] w-full bg-white drop-shadow-xl border border-lineColor left-0 right-0 z-50"
            ref={pagenumber}
          >
            <ul>
              {[20, 30, 50, 100].map(
                (item: number, index: number, array: number[]) => (
                  <li
                    key={item}
                    onClick={(e) => {
                      e.stopPropagation();
                      setPage_size(item);
                      setActionPage("");
                      handelPageSizeSelect();
                    }}
                    className={`${
                      array.length - 1 === index ? "" : "border-b"
                    } block border-b border-lineColor text-start  font-normal text-font14  text-textColor py-[6px] px-3 hover:bg-grayColor/50 last:border-0`}
                  >
                    {item}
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

export default PageSize;
