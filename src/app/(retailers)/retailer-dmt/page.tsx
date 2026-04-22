"use client";
import { clients } from "@/app/(admin)/json";
import NoDataFound from "@/component/global/NoDataFound";
import Pagination from "@/component/global/Pagination";
import { Status } from "@/component/global/Status";
import TableLayout from "@/component/global/TableLayout";
import TableLoader from "@/component/global/TableLoader";
import { useState } from "react";
import { PiPrinterFill } from "react-icons/pi";
import InputIcon from "../_components/global_components/InputIcon";
import RetailerSorting from "../_components/global_components/retailer-sorting/RetailerSorting";
import RetailersBreadcrumb from "../_components/global_components/RetailersBreadcrumb";
import PaymentReceiptModal from "./PaymentReceiptModal";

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
const Page = () => {
  const [loading] = useState(false);
  const [pay, setPay] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  return (
    <>
      <PaymentReceiptModal setPayReceipt={setPay} PayReceipt={pay} />
      <div className="w-full h-full">
        <RetailersBreadcrumb
          firstLink="Retailer/"
          mainLink="Domestic money transfer"
          title="Domestic money transfer (DMT)"
        />
        <div className="w-full flex  justify-start px-3 py-2 gap-x-5 border-b border-lineColor">
          <div className="relative max-w-[450px] w-full hidden lg:block">
            <h5 className="text-textColor font-medium text-font15">
              Mobile Number
            </h5>
            <p className="text-textColor text-font14 font-normal">
              The Domestic Money Transfer service allows money transfers to any
              bank account in India without visiting a bank.
            </p>
          </div>
          <form className="relative w-full">
            <div className="flex items-center w-full gap-x-3">
              <InputIcon
                label="Enter Mobile Number"
                placeholder="Enter Mobile Number"
                type="text"
              />
              <button type="submit" className="redBtn !w-auto mt-[26px]">
                submit
              </button>
            </div>
          </form>
        </div>
        <RetailerSorting
          isFilterButton={true}
          drawer={filterOpen}
          setDrawer={setFilterOpen}
        />
        <TableLayout ClassName=" h-[calc(100%-215px)] md:h-[calc(100%-237px)]">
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
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          <div className="flex items-center justify-center">
                            <Status active={true} status="active" />
                          </div>
                        </td>
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          <div className="flex items-center justify-center">
                            <PiPrinterFill
                              className="text-redColor size-5 cursor-pointer"
                              onClick={() => setPay(!pay)}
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
    </>
  );
};

export default Page;
