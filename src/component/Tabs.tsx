"use client";
import React, { useState } from "react";
import { RiArrowDownSLine } from "react-icons/ri";
interface TabItem {
  tb: string;
  setValue: string;
}
interface TabsProps {
  classRight?: string;
  className1?: string;
  aboutTab: string;
  setAboutTab: React.Dispatch<React.SetStateAction<string>>;
  array: TabItem[];
  setPage_size?: React.Dispatch<React.SetStateAction<number>>;
  setOptionSelect?: React.Dispatch<React.SetStateAction<string>>;
  setTableSearch?: React.Dispatch<React.SetStateAction<string>>;
  ClassName?: string;
}
function Tabs({
  classRight,
  className1,
  ClassName,
  aboutTab,
  setAboutTab,
  array,
  setPage_size,
  setOptionSelect,
  setTableSearch,
}: TabsProps) {
  const [dro, setDrp] = useState(array[0]?.tb);
  const [Display, setDisplay] = useState(false);

  const handleTabClick = (value: string) => {
    setAboutTab(value);
    if (setTableSearch) {
      setTableSearch("");
    }
    if (setPage_size) {
      setPage_size(20);
    }
    if (setOptionSelect) {
      setOptionSelect("select...");
    }
    setDrp(value);
    setDisplay(!Display);
  };
  return (
    <div className={`w-full border-lineColor border-b ${ClassName}`}>
      {/* mobile view */}
      <div className="block md:hidden">
        <button
          type="button"
          onClick={() => setDisplay(!Display)}
          className=" h-[32px] flex items-center Mobile-tabButton"
        >
          {dro}
          <RiArrowDownSLine className="text-font20 font-medium text-redColor ms-1" />
        </button>
        {Display && (
          <div
            className={`absolute z-[4] bg-white shadow-md border border-lineColor border-s-0 ${classRight}`}
          >
            <ul className="md:flex overflow-auto whitespace-nowrap horizontal-scroll ">
              {array.map((item, index) => (
                <li key={index}>
                  <button
                    type="button"
                    className={`Mobile-tabButton cursor-pointer ${
                      item.setValue === aboutTab
                        ? "bg-redColor !text-white"
                        : "bg-white"
                    }`}
                    onClick={() => handleTabClick(item.setValue)}
                  >
                    {item.tb}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* desktop */}
      <ul className="md:flex overflow-auto whitespace-nowrap horizontal-scroll hidden">
        {array.map((item, index) => (
          <li key={index}>
            <button
              type="button"
              className={`tabButton cursor-pointer ${className1} ${
                item.setValue === aboutTab
                  ? "bg-redColor !text-white"
                  : "bg-white"
              }`}
              onClick={() => handleTabClick(item.setValue)}
            >
              {item.tb}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Tabs;
