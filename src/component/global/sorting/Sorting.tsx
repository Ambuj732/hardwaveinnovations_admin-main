"use client";
import React, { useState, useRef } from "react";
import searchImg from "@/img/search.svg";
import { TiArrowSortedDown, TiArrowSortedUp } from "react-icons/ti";
import Image from "next/image";
import { FaFilter } from "react-icons/fa";
import useOnClickOutside from "use-onclickoutside";
import { LuListFilter } from "react-icons/lu";
import FilterDrawer from "./FilterDrawer";
import { SlCalender } from "react-icons/sl";
import { IoMdClose } from "react-icons/io";

const dropdownOptions = [
  { value: "20", label: "20" },
  { value: "30", label: "30" },
  { value: "40", label: "40" },
  { value: "50", label: "50" },
  { value: "100", label: "100" },
];
const exportOptions = [
  { value: "Excel", label: "Excel" },
  { value: "CSV", label: "CSV" },
  { value: "PDF", label: "PDF" },
];

interface Props {
  calender?: boolean;
  ExportBtn?: boolean;
  OnExportBtn?: () => void;
  OnImportBtn?: () => void;
  importBtn?: boolean;
  isFilterButton?: boolean;
  drawer?: boolean;
  setDrawer?: React.Dispatch<React.SetStateAction<boolean>>;
}

function Sorting({
  calender,
  isFilterButton,
  OnExportBtn,
  drawer,
  setDrawer,
  importBtn,
  ExportBtn,
  OnImportBtn,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [mobFilter, setMobFilter] = useState(false);

  const [selectedHeaderMenu, setSelectedHeaderMenu] = useState("");
  const [selectedValue, setSelectedValue] = useState("20");
  const [selectedValue1, setSelectedValue1] = useState("Excel");
  const [selectedHeaderMenu1, setSelectedHeaderMenu1] = useState("");

  useOnClickOutside(ref as React.RefObject<HTMLElement>, () => {
    setSelectedHeaderMenu("");
    setSelectedHeaderMenu1("");
    setMobFilter(false);
  });

  return (
    <div className="w-full p-2 border-b border-lineColor">
      <div className="flex justify-between w-full">
        <div className="relative block md:hidden">
          <button
            type="button"
            className="min-w-[40px] h-full flex items-center justify-center border border-lineColor me-2"
            onClick={() => setMobFilter(true)}
          >
            <LuListFilter className="size-4 text-redColor" />
          </button>
          {mobFilter && (
            <div
              className="border border-lineColor min-w-[200px] p-2 absolute top-[35px] left-0 bg-white shadow-lg"
              ref={ref}
            >
              mobile view
            </div>
          )}
        </div>
        <div className="relative w-full hidden md:flex gap-x-2">
          <button
            type="button"
            className="max-w-[75px] w-full !py-[5px] h-full px-[10px] border border-lineColor relative cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedHeaderMenu(
                selectedHeaderMenu === "sortNumber" ? "" : "sortNumber"
              );
            }}
          >
            <div className="flex justify-between items-center">
              <p className="font-normal text-font14  text-textColor">
                {selectedValue}
              </p>
              {selectedHeaderMenu === "sortNumber" ? (
                <TiArrowSortedUp className="text-redColor size-5" />
              ) : (
                <TiArrowSortedDown className="text-redColor size-5" />
              )}
            </div>
            {selectedHeaderMenu === "sortNumber" && (
              <div
                className="absolute top-[33px] w-full bg-white drop-shadow-xl border border-lineColor left-0 right-0 z-50"
                ref={ref}
              >
                <ul>
                  {dropdownOptions.map((option) => (
                    <li
                      key={option.value}
                      className="block border-b border-lineColor text-start  font-normal text-font14  text-textColor py-[6px] px-3 hover:bg-grayColor/50 last:border-0"
                      onClick={() => {
                        setSelectedValue(option.value);
                        setSelectedHeaderMenu("");
                      }}
                    >
                      {option.label}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </button>
          <button
            type="button"
            className="max-w-[90px] w-full !py-[5px] h-full px-[10px] border border-lineColor relative cursor-pointer"
            onClick={() =>
              setSelectedHeaderMenu1(
                selectedHeaderMenu1 === "Export" ? "" : "Export"
              )
            }
          >
            <div className="flex justify-between items-center">
              <p className="font-normal text-font14  text-textColor">
                {selectedValue1}
              </p>
              {selectedHeaderMenu1 === "Export" ? (
                <TiArrowSortedUp className="text-redColor size-5" />
              ) : (
                <TiArrowSortedDown className="text-redColor size-5" />
              )}
            </div>
            {selectedHeaderMenu1 === "Export" && (
              <div
                className="absolute top-[33px] w-full bg-white drop-shadow-xl border border-lineColor left-0 right-0 z-50"
                ref={ref}
              >
                <ul>
                  {exportOptions.map((option) => (
                    <li
                      key={option.value}
                      className="block border-b border-lineColor text-start px-3 font-normal text-font14 text-textColor py-[6px] hover:bg-grayColor/50"
                      onClick={() => {
                        setSelectedValue1(option.value);
                        setSelectedHeaderMenu1("");
                      }}
                    >
                      {option.label}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </button>
          {calender && (
            <div className="flex items-center gap-x-2  !py-[5px] h-full px-[10px] border border-lineColor relative ">
              <SlCalender className="text-redColor size-4" />
              <span className="text-textColor text-font13 font-normal">
                1 Jul 2025 - 16 Jul 2025
              </span>
              <button
                type="button"
                className="cursor-pointer bg-transparent outline-none"
              >
                <IoMdClose className="text-redColor size-4 " />
              </button>
            </div>
          )}
          {/* importBtn */}
          {importBtn && (
            <button
              type="button"
              className="border border-lineColor px-3 text-textColor text-font14 uppercase cursor-pointer"
              onClick={OnImportBtn}
            >
              import
            </button>
          )}
          {/* export */}
          {ExportBtn && (
            <button
              type="button"
              className="border border-lineColor px-3 text-textColor text-font14 uppercase cursor-pointer"
              onClick={OnExportBtn}
            >
              export
            </button>
          )}
        </div>
        <div className="relative w-full justify-between md:justify-end flex gap-x-2">
          <div className=" border border-lineColor max-w-full md:max-w-[300px] w-full">
            <div className="flex justify-between items-center">
              <input
                type="text"
                placeholder="Search.."
                className="w-full !py-[5px] px-3 pe-0 relative focus:outline-none text-font14 font-normal text-textColor h-full placeholder:text-placeholder/35"
              />
              <button
                type="button"
                className="px-3 h-full bg-white flex justify-center items-center"
              >
                <Image src={searchImg} width={20} height={20} alt="Search" />
              </button>
            </div>
          </div>
          {isFilterButton && (
            <div
              className="max-w-[37px] w-full h-full flex items-center justify-center cursor-pointer border border-lineColor"
              onClick={() => setDrawer && setDrawer(!drawer)}
            >
              <FaFilter className="size-4 text-redColor" />
            </div>
          )}
          {drawer && (
            <FilterDrawer
              drp={drawer}
              setDrp={
                setDrawer as React.Dispatch<React.SetStateAction<boolean>>
              }
              title="Group"
              loading={false}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default Sorting;
