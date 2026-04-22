"use client";
import { clients } from "@/app/(admin)/json";
import NoDataFound from "@/component/global/NoDataFound";
import Pagination from "@/component/global/Pagination";
import { Status } from "@/component/global/Status";
import TableLayout from "@/component/global/TableLayout";
import TableLoader from "@/component/global/TableLoader";
import { useState } from "react";
import RetailerSorting from "../_components/global_components/retailer-sorting/RetailerSorting";
import RetailersBreadcrumb from "../_components/global_components/RetailersBreadcrumb";
import PayoutMobileInput from "./_XtransferComponents/PayoutMobileInput";
import PayoutPrintModal from "./_XtransferComponents/PayoutPrintModal";

const tableHeader = [
  { label: "Sr no" },
  { label: "Date" },
  { label: "customer number" },
  { label: "transaction amount" },
  { label: "benificiary details" },
  { label: "trn id" },
  { label: "transaction status" },
  { label: "check status" },
  { label: "Status" },
];
const Page = () => {
  const [loading] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [printPayout, setPrintPayout] = useState(false);
  return (
    <>
      <PayoutPrintModal setPrintMdl={setPrintPayout} printMdl={printPayout} />
      <div className="w-full h-full">
        <RetailersBreadcrumb
          firstLink="Retailer/"
          mainLink="x-Transfer"
          title="Dx-Transfer"
        />
        <div className="w-full flex justify-start px-3 py-2 pb-0 gap-x-5 border-b border-lineColor">
          <PayoutMobileInput />
        </div>
        <RetailerSorting
          isFilterButton={true}
          drawer={filterOpen}
          setDrawer={setFilterOpen}
        />
        <TableLayout ClassName=" h-[calc(100%-224px)] md:h-[calc(100%-246px)]">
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
                          <p
                            className="text-redColor underline underline-offset-4 cursor-pointer"
                            onClick={() => setPrintPayout(!printPayout)}
                          >
                            BO45CIZO8JZJ
                          </p>
                        </td>
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          <div className="flex items-center justify-center">
                            <Status active={true} status="active" />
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
