"use client";
import { clients } from "@/app/(admin)/json";
import NoDataFound from "@/component/global/NoDataFound";
import Pagination from "@/component/global/Pagination";
import StatusButton from "@/component/global/StatusButton";
import TableLayout from "@/component/global/TableLayout";
import TableLoader from "@/component/global/TableLoader";
import { useState } from "react";
import CheckStatus from "../_components/global_components/CheckStatus";
import RetailerSorting from "../_components/global_components/retailer-sorting/RetailerSorting";
import { PiPrinterFill } from "react-icons/pi";
import AepsPaymentPrint from "./AepsPaymentPrint";
const tableHeader = [
  { label: "Sr no" },
  { label: "Date" },
  { label: "Unique ID" },
  { label: "Mobile Number" },
  { label: "Bank Details" },
  { label: "Request Type" },
  { label: "Amount" },
  { label: "Status" },
  { label: "check" },
  { label: "Print" },
];
const AepsTable = () => {
  const [loading] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [RetailerAps, setRetailerAps] = useState(false);
  return (
    <div className="w-full h-full overflow-hidden">
      <RetailerSorting
        isFilterButton={true}
        drawer={filterOpen}
        setDrawer={setFilterOpen}
      />
      <AepsPaymentPrint setPrintMdl={setRetailerAps} printMdl={RetailerAps} />
      <TableLayout ClassName="!h-[calc(100%-95px)] overflow-auto ">
        <div className="overflow-auto h-full shadow-inner horizontal-scroll relative">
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
                        {item.date}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        TCPLAEPS_5Za9P0cG
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        8469397846
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        BANK OF BARODA
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor w-[80px]">
                        CashWithdrawal
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor w-[120px]">
                        100.00
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor w-[120px]">
                        <StatusButton status="Approved" />
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor w-[80px]">
                        <div className="flex items-center justify-center">
                          <CheckStatus />
                        </div>
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor w-[120px]">
                        <div className="flex items-center justify-center">
                          <PiPrinterFill
                            className="text-redColor size-5 cursor-pointer"
                            onClick={() => setRetailerAps(!RetailerAps)}
                          />
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <NoDataFound />
                )}
              </tbody>
            )}
          </table>
        </div>
      </TableLayout>
      <Pagination />
    </div>
  );
};

export default AepsTable;
