"use client";
import Breadcrumb from "@/component/global/Breadcrumb";
import { useState } from "react";
import withAdminContent from "../_AdminComponent/adminLayout/withAdminContent";
import ReverseTransactionModel from "./ReverseTransactionModel";
import ReverseTransactionTable from "./ReverseTransactionTable";

const EnhancedReverseTransactionTable = withAdminContent(
  ReverseTransactionTable,
  "admin_hub/admin/service/charges/reverse/"
);

const ReverseTransactionPage = () => {
  const [crtModel, setCrtModal] = useState(false);
  return (
    <>
      {crtModel && (
        <ReverseTransactionModel
          modalToggle={crtModel}
          setModalToggle={setCrtModal}
        />
      )}
      <div className="w-full h-full">
        <Breadcrumb
          firstLink="reverse transaction"
          mainLink="reverse transaction"
          title="reverse transaction"
          CreateModel={() => setCrtModal(!crtModel)}
          createBtn={true}
          createBtnTitle="Add"
        />
        <EnhancedReverseTransactionTable />
      </div>
    </>
  );
};

export default ReverseTransactionPage;

// setBannerModel={setCrtModal}
// bannerModel={crtModel}
// loading={loading}
// setLoading={setLoading}
{
  /* <Sorting isFilterButton={true} />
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
                  {item.title}
                </td>
                <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                  {item.bannerType}
                </td>
                <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                  {item.description}
                </td>
                <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                  1250
                </td>
                <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                  1250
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
<Pagination /> */
}
