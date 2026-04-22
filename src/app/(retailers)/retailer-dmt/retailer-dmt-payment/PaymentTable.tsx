"use client";
import { clients } from "@/app/(admin)/json";
import NoDataFound from "@/component/global/NoDataFound";
import Pagination from "@/component/global/Pagination";
import TableLayout from "@/component/global/TableLayout";
import TableLoader from "@/component/global/TableLoader";
import { useState } from "react";
import { FaUniversity } from "react-icons/fa";
import { IoIosRefresh } from "react-icons/io";
import RetailerSorting from "../../_components/global_components/retailer-sorting/RetailerSorting";

interface PaymentProps {
  loading?: boolean;
  OnBeneficiary?: () => void;
}
const tableHeader = [
  { label: "Sr no" },
  { label: "Date" },
  { label: "Sender Details" },
  { label: "DMT Channel" },
  { label: "Beneficiary Name" },
  { label: "Bank Details" },
  { label: "IFSC code" },
  { label: "Txn ID / UTR" },
  { label: "Amount" },
  { label: "Status" },
];
const PaymentTable = ({ loading, OnBeneficiary }: PaymentProps) => {
  const [activeTab, setActiveTab] = useState<"beneficiary" | "transaction">(
    "beneficiary"
  );
  const [filterOpen, setFilterOpen] = useState(false);
  return (
    <div className="w-full h-full">
      <div className="border-b border-lineColor w-full md:flex items-center justify-between">
        <div className="relative flex items-center">
          <div
            className={`px-3 py-2  text-font14 uppercase font-medium cursor-pointer border-e border-lineColor ${
              activeTab === "beneficiary"
                ? "bg-redColor text-white"
                : "bg-blue text-textColor"
            }`}
            onClick={() => setActiveTab("beneficiary")}
          >
            Beneficiary list
          </div>
          <div
            className={`px-3 py-2 text-font14 uppercase font-medium cursor-pointer border-e border-lineColor ${
              activeTab === "transaction"
                ? "bg-redColor text-white"
                : "bg-blue text-textColor"
            }`}
            onClick={() => setActiveTab("transaction")}
          >
            Past transaction List
          </div>
        </div>
        <div className="flex items-center justify-end gap-x-3">
          <button
            type="button"
            className="bg-redColor cursor-pointer p-1.5 flex items-center rounded-[3px]"
          >
            <IoIosRefresh className="text-white size-5" />
          </button>
          <button
            type="button"
            className="redBtn !rounded-[0px] flex items-center gap-x-1.5"
            onClick={OnBeneficiary}
          >
            <span>
              <FaUniversity className="text-white size-5" />
            </span>
            ADd Beneficiary
          </button>
        </div>
      </div>
      <RetailerSorting
        isFilterButton={true}
        drawer={filterOpen}
        setDrawer={setFilterOpen}
      />
      <TableLayout ClassName="!h-[calc(100%-230px)] md:!h-[calc(100%-332px)] xl:!h-[calc(100%-348px)]">
        <div className="overflow-auto h-full shadow-inner horizontal-scroll relative">
          {activeTab === "beneficiary" && (
            <table
              className={`w-full ${
                loading || clients?.length === 0 ? "h-full" : "h-full"
              }`}
            >
              <thead className="w-full bg-TableHeader sticky top-0 z-10">
                <tr>
                  {tableHeader.map((item, index) => (
                    <th
                      className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-start"
                      key={index}
                    >
                      {item.label}
                    </th>
                  ))}
                  <th className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-center w-[80px]">
                    Action
                  </th>
                </tr>
              </thead>
              {loading ? (
                <TableLoader />
              ) : (
                <tbody>
                  {clients?.length > 0 ? (
                    clients.map((item, index) => (
                      <tr
                        key={index}
                        className="border-collapse hover:bg-grayColor/80 border-b border-lineColor"
                      >
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          {item.srNo}
                        </td>
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          21-07-2025 12:27 PM
                        </td>
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          {item.bannerType}
                        </td>
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          {item.description}
                        </td>
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          {item.bannerType}
                        </td>{" "}
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          {item.bannerType}
                        </td>{" "}
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          {item.bannerType}
                        </td>{" "}
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          {item.bannerType}
                        </td>{" "}
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          {item.bannerType}
                        </td>{" "}
                      </tr>
                    ))
                  ) : (
                    <NoDataFound />
                  )}
                </tbody>
              )}
            </table>
          )}
        </div>
      </TableLayout>
      <Pagination />
    </div>
  );
};

export default PaymentTable;
