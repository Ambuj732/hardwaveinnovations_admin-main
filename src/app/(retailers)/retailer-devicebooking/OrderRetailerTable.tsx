"use client";
import { clients } from "@/app/(admin)/json";
import NoDataFound from "@/component/global/NoDataFound";
import Pagination from "@/component/global/Pagination";
import TableLayout from "@/component/global/TableLayout";
import TableLoader from "@/component/global/TableLoader";
import { useState } from "react";
import RetailerSorting from "../_components/global_components/retailer-sorting/RetailerSorting";
const tableHeader = [
  { label: "Sr no" },
  { label: "Date" },
  { label: "user details" },
  { label: "booking id" },
  { label: "total quantity" },
  { label: "unit price" },
  { label: "total price" },
  { label: "Status" },
  { label: "track id" },
  { label: "action" },
];
const OrderRetailerTable = () => {
  const [loading] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  return (
    <>
      <div className="w-full h-full overflow-hidden">
        <RetailerSorting
          isFilterButton={true}
          drawer={filterOpen}
          setDrawer={setFilterOpen}
        />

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
                          10-07-2025 02:58 PM
                        </td>
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          {item.date}
                        </td>

                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          1010100000626540
                        </td>
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          -
                        </td>

                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          ₹10.00
                        </td>
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          1010100000626540
                        </td>
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          -
                        </td>

                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          ₹10.00
                        </td>
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          ₹10.00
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
    </>
  );
};

export default OrderRetailerTable;
