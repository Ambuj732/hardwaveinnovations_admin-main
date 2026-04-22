"use client";
import Tabs from "@/component/Tabs";
import { useRouter } from "next/navigation";
import React from "react";
import { RiArrowGoBackFill } from "react-icons/ri";

const OverviewHeader = ({
  randomStuff,
  setRandomStuff,
}: {
  randomStuff: string;
  setRandomStuff: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const tab = [
    { id: 1, tb: "Profile", setValue: "Profile" },
    // { id: 2, tb: "Statistics", setValue: "Statistics" },
    { id: 3, tb: "Services & charge", setValue: "Services & charge" },
    { id: 3, tb: "Bank List", setValue: "Bank List" },
  ];
  const router = useRouter();
  return (
    <div className="w-full border-b border-lineColor px-2 md:px-3 py-[6px] flex justify-between items-center bg-white">
      <div className="relative flex items-center gap-x-3">
        <button
          type="button"
          onClick={() => router.push("/admin-users")}
          className="bg-white p-[9px] border border-lineColor uppercase rounded-[2px] font-normal md:block hidden"
        >
          <RiArrowGoBackFill className="size-4 text-redColor font-medium" />
        </button>
        <div className="relative">
          <div className="mb-1 w-full hidden md:block">
            <ul className="flex items-center justify-start">
              <li className="text-[12px] font-normal text-textColor capitalize">
                Users/
              </li>

              <li className="text-[12px] font-normal text-redColor capitalize">
                Users List
              </li>
            </ul>
          </div>
          <h5 className="text-font16 text-textColor font-semibold uppercase">
            Partner Overview
          </h5>
        </div>
      </div>
      <div className="relative flex items-center gap-x-2">
        <Tabs
          setAboutTab={setRandomStuff}
          aboutTab={randomStuff}
          array={tab}
          ClassName="border"
          classRight="right-0"
          className1="border-e border-lineColor !capitalize"
        />
      </div>
    </div>
  );
};

export default OverviewHeader;
