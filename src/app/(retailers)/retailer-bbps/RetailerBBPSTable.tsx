"use client";
import { clients } from "@/app/(admin)/json";
import NoDataFound from "@/component/global/NoDataFound";
import Pagination from "@/component/global/Pagination";
import StatusButton from "@/component/global/StatusButton";
import TableLayout from "@/component/global/TableLayout";
import TableLoader from "@/component/global/TableLoader";
import { useState } from "react";
import { PiPrinterFill } from "react-icons/pi";
import RetailerSorting from "../_components/global_components/retailer-sorting/RetailerSorting";
import BbpsPaymentPrint from "./BbpsPaymentPrint";
const tableHeader = [
  { label: "Sr no" },
  { label: "Date" },
  { label: "Biller id" },
  { label: "category" },
  { label: "Customer INfo" },
  { label: "Amount" },
  { label: "Status" },
  { label: "receipt" },
];
const RetailerBBPSTable = () => {
  const [loading] = useState(false);
  const [printModal, setPrintModal] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  return (
    <div className="w-full h-full overflow-hidden">
      <RetailerSorting
        isFilterButton={true}
        drawer={filterOpen}
        setDrawer={setFilterOpen}
      />
      <BbpsPaymentPrint printMdl={printModal} setPrintMdl={setPrintModal} />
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
                        ICIC00000NATSI
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        Credit Card
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        8849279590
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        1.00
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor w-[80px]">
                        <StatusButton status="Pending" />
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor w-[80px]">
                        <div className="w-full flex justify-center items-center">
                          <PiPrinterFill
                            className="text-redColor size-5 cursor-pointer"
                            onClick={() => setPrintModal(!printModal)}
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

export default RetailerBBPSTable;
