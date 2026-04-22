"use client";
import { useState } from "react";
import RetailersBreadcrumb from "../_components/global_components/RetailersBreadcrumb";
import RetailerChargesTable from "./RetailerChargesTable";
import RetailerEarningTable from "./RetailerEarningTable";
const retailerTabs = [
  { label: "Earning", key: "Earning" },
  { label: "Charges Reports", key: "Charges Reports" },
  { label: "Business Reports", key: "Business Reports" },
  { label: "Top up", key: "Top up" },
  { label: "Fund Request", key: "Fund Request" },
  { label: "Balance Transfer", key: "Balance Transfer" },
];
const Page = () => {
  const [retailerTab, setRetailerTab] = useState("Earning");
  return (
    <div className="w-full h-full">
      <RetailersBreadcrumb
        firstLink="Retailer /"
        mainLink="Reports"
        title="Reports"
      />

      <div className="overflow-auto h-[calc(100%-38px)] md:h-[calc(100%-59px)] relative horizontal-scroll">
        <div className="grid grid-cols-12 h-full ">
          <div className="col-span-full md:col-span-3 lg:col-span-2 xl:col-span-2 md:h-full md:overflow-auto">
            <form className="h-full overflow-auto horizontal-scroll relative w-full border-t md:border-t-0 md:border-e border-lineColor">
              <div className="w-full">
                <ul className="flex whitespace-nowrap md:block">
                  {retailerTabs.map((tab) => (
                    <li
                      key={tab.key}
                      className={`px-2 py-2 w-full text-start text-font15 font-normal capitalize cursor-pointer border-b border-lineColor ${
                        retailerTab === tab.label
                          ? "bg-redColor text-white"
                          : "bg-white text-textColor"
                      }`}
                      onClick={() => setRetailerTab(tab.label)}
                    >
                      {tab.label}
                    </li>
                  ))}
                </ul>
              </div>
            </form>
          </div>
          <div className="col-span-full md:col-span-9 lg:col-span-10 xl:col-span-10 md:h-full md:overflow-auto">
            {retailerTab === "Earning" && <RetailerEarningTable />}
            {retailerTab === "Charges Reports" && <RetailerChargesTable />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
