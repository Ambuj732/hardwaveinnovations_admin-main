"use client";
import { clients } from "@/app/(admin)/json";
import ActionButton from "@/component/global/ActionButton";
import DeleteModel from "@/component/global/DeleteModel";
import NoDataFound from "@/component/global/NoDataFound";
import Pagination from "@/component/global/Pagination";
import StatusButton from "@/component/global/StatusButton";
import TableLayout from "@/component/global/TableLayout";
import TableLoader from "@/component/global/TableLoader";
import { useState } from "react";
import RetailerSorting from "../_components/global_components/retailer-sorting/RetailerSorting";
import RetailersBreadcrumb from "../_components/global_components/RetailersBreadcrumb";
import BankModal from "./BankModal";

const tableHeader = [
  { label: "Sr no" },
  { label: "Date" },
  { label: "user Details" },
  { label: "parent Details" },
  { label: "user category" },
  { label: "contact " },
  { label: "email id" },
  { label: "balance" },
  { label: "Status" },
];
const Page = () => {
  const [deleteModel, setDeleteModel] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [bankMdl, setBankMdl] = useState(false);
  return (
    <div className="w-full h-full">
      <BankModal
        setBankModal={setBankMdl}
        bankModal={bankMdl}
        loading={loading}
        setLoading={setLoading}
      />
      <DeleteModel setModel={setDeleteModel} model={deleteModel} />
      <RetailersBreadcrumb
        firstLink="retailers"
        mainLink="Banks"
        title="Banks"
        addModal={true}
        OnModal={() => setBankMdl(!bankMdl)}
      />
      <RetailerSorting
        isFilterButton={true}
        drawer={filterOpen}
        setDrawer={setFilterOpen}
      />
      <TableLayout>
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
                <th className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-end w-[120px]">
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
                        {item.date}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        {item.bannerType}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        {item.bannerType}
                      </td>{" "}
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        {item.bannerType}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        {item.description}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        {item.email}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        465465
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        <StatusButton status="Approved" />
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor text-end">
                        <ActionButton onView={true} />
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

export default Page;
