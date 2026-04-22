"use client";
import Breadcrumb from "@/component/global/Breadcrumb";
import { AdminContext } from "@/context/AdminContext";
import withAdminContent from "../../_AdminComponent/adminLayout/withAdminContent";
import ApproveRejectModal from "./ApproveRejectModal";
import CapitalRequestTable from "./CapitalRequestTable";

const EnhancedCapitalRequestTable = withAdminContent(
  CapitalRequestTable,
  "admin_hub/retailers/fund-request/"
);

const Page = () => {
  const {
    ApproveRejectToggle,
    setApproveRejectToggle,
    ApproveRejectPayload,
    setApproveRejectPayload,
    ApproveRejectMethod,
    setApproveRejectMethod,
  } = AdminContext();
  return (
    <div className="w-full h-full">
      {/* <ImageOverview setImgOverview={setImgModal} imgOverview={imgModal} /> */}
      {ApproveRejectToggle && (
        <ApproveRejectModal
          model={ApproveRejectToggle}
          setModel={setApproveRejectToggle}
          ApproveRejectPayload={ApproveRejectPayload}
          setApproveRejectPayload={setApproveRejectPayload}
          ApproveRejectMethod={ApproveRejectMethod}
          setApproveRejectMethod={setApproveRejectMethod}
        />
      )}
      <Breadcrumb
        firstLink="Capital Management"
        mainLink="  Capital Request List"
        title="Capital Request"
      />
      <EnhancedCapitalRequestTable />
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
                <th className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-center w-[80px]">
                  Receipt
                </th>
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
                      <td className="px-3 py-[7px] whitespace-nowrap text-font13 text-textColor">
                        {item.srNo}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font13 text-textColor">
                        18-07-2025 12:41 PM
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font13 text-textColor">
                        Jay Bhavsar
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font13 text-textColor">
                        STATE BANK OF INDIA
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font13 text-textColor">
                        Counter Deposit
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font13 text-textColor">
                        1111.00
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font13 text-textColor">
                        1234567uuuu
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font13 text-textColor">
                        test image
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font13 text-textColor">
                        <StatusButton status="Approved" />
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font13 text-textColor">
                        <div className="flex justify-center items-center">
                          <PiPrinterFill
                            className="text-redColor size-5 cursor-pointer"
                            onClick={() => setImgModal(!imgModal)}
                          />
                        </div>
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font13 text-textColor">
                        <div className="flex items-center justify-center">
                          <ActionDropDown
                            Approve={true}
                            Reject={true}
                            handleApprove={() => setAppRej(!appRej)}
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
      </TableLayout> */}
      {/* <Pagination /> */}
    </div>
  );
};

export default Page;
