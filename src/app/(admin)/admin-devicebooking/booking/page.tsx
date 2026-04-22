"use client";
import Breadcrumb from "@/component/global/Breadcrumb";
import { useState } from "react";
import withAdminContent from "../../_AdminComponent/adminLayout/withAdminContent";
import OrderTable from "./OrderTable";

const EnhancedOrderTable = withAdminContent(
  OrderTable,
  "admin_hub/device-order/"
);

const Page = () => {
  const [approveModal, setApproveModal] = useState(false);
  const [itemValues, setItemValues] = useState({
    product_id: "",
    do_id: "",
    quantity: "",
  });

  const [rejectModal, setRejectModal] = useState(false);

  return (
    <div className="w-full h-full">
      <Breadcrumb
        title="device booking"
        firstLink="order booking"
        mainLink="Booking Request"
      />
      <EnhancedOrderTable
        // setProduct_id={setProduct_id}
        // setDoId={setDoId}
        setItemValues={setItemValues}
        setApproveModal={setApproveModal}
        setRejectModal={setRejectModal}
      />
      {/* <Sorting isFilterButton={true} /> */}
      {/* <TableLayout>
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
                        {item.bannerType}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        {item.bannerType}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        {item.bannerType}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        {item.description}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        {item.bannerType}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font13 text-textColor">
                        <StatusButton status="Approved" />
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font13 text-textColor">
                        <div className="flex items-center justify-center">
                          <ActionDropDown Approve={true} Reject={true} />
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
      </TableLayout> */}
      {/* <Pagination /> */}
    </div>
  );
};

export default Page;
