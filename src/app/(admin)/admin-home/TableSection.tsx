"use client";
import Tabs from "@/component/Tabs";
import { useState } from "react";
import ApproveRejectModal from "../admin-managefunds/capital_request/ApproveRejectModal";
import FundRequestTable from "./FundRequestTable";
import NewKycTable from "./newKycTable";
import UserBankRequestTable from "./UserBankRequestTable";
import ContactEnquiryTable from "./ContactEnquiryTable";
const tableHeader = [
  { label: "Sr no" },
  { label: "date" },
  { label: "name" },
  { label: "transaction" },
  { label: "bank Details" },
  { label: "receipt" },
  { label: "Status" },
];
const tab = [
  {
    id: 1,
    tb: "Fund Request",
    setValue: "Fund Request",
    className1: "border border-lineColor",
  },
  {
    id: 2,
    tb: "New User KYC",
    setValue: "NewuserKYC",
    className1: "border border-lineColor",
  },
  {
    id: 3,
    tb: "User's Bank Request",
    setValue: "UsersBankRequest",
    className1: "border border-lineColor",
  },
  {
    id: 4,
    tb: "Contact Enquiry",
    setValue: "ContactEnquiry",
    className1: "border border-lineColor",
  },
];

const TableSection = () => {
  const [loading] = useState(false);
  const [selectedTable, setSelectedTable] = useState("Fund Request");
  const [fundRequestOpenModal, setFundRequestOpenModal] = useState(false);
  const [manualCrDrModal, setManualCrDrModal] = useState(false);
  const [approveRejectMethod, setApproveRejectMethod] = useState("");
  const [approveRejectPayload, setApproveRejectPayload] = useState({
    fr_id: "",
    request_status: "",
    reason: "",
  });

  const DashboardTable = (() => {
    switch (selectedTable) {
      case "FundRequest":
        return FundRequestTable;
      case "NewuserKYC":
        return NewKycTable;
      case "UsersBankRequest":
        return UserBankRequestTable;
        case "ContactEnquiry":
        return ContactEnquiryTable;
      default:
        return FundRequestTable;
    }
  })();

  return (
    <>
      {fundRequestOpenModal && (
        <ApproveRejectModal
          model={fundRequestOpenModal}
          setModel={setFundRequestOpenModal}
          ApproveRejectPayload={approveRejectPayload}
          setApproveRejectPayload={setApproveRejectPayload}
          ApproveRejectMethod={approveRejectMethod}
          setApproveRejectMethod={setApproveRejectMethod}
        />
      )}
      <div className="w-full border shadow-lg  border-lineColor h-[350px] overflow-hidden relative mb-3">
        <div className="h-full relative w-full">
          <Tabs
            setAboutTab={setSelectedTable}
            aboutTab={selectedTable}
            array={tab}
            className1="border-e border-lineColor"
          />
          <div className="h-full w-full  relative">
            <div className="h-[268px] relative">
              <div className="w-full h-full shadow-inner relative">
                {selectedTable === "Fund Request" && (
                  // <div className="w-full h-full shadow-inner relative">
                  //   <div className="overflow-auto h-full horizontal-scroll relative">
                  //     <div className=" w-full shadow-lg relative h-full">
                  //       <table
                  //         className={`w-full relative ${
                  //           loading || clients?.length === 0 ? "h-full" : "h-full"
                  //         }`}
                  //       >
                  //         <thead className="w-full bg-TableHeader sticky top-0 z-10">
                  //           <tr>
                  //             {tableHeader.map((item, index) => (
                  //               <th
                  //                 className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-start"
                  //                 key={index}
                  //               >
                  //                 {item.label}
                  //               </th>
                  //             ))}
                  //             <th className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-end w-[120px]">
                  //               Action
                  //             </th>
                  //           </tr>
                  //         </thead>
                  //         {loading ? (
                  //           <TableLoader />
                  //         ) : (
                  //           <tbody>
                  //             {clients?.length > 0 ? (
                  //               clients.map((item, index) => (
                  //                 <tr
                  //                   key={index}
                  //                   className="border-collapse hover:bg-grayColor/80 border-b border-lineColor"
                  //                 >
                  //                   <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                  //                     {item.srNo}
                  //                   </td>

                  //                   <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                  //                     {item.date}
                  //                   </td>
                  //                   <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                  //                     {item.description}
                  //                   </td>
                  //                   <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                  //                     {item.bannerType}
                  //                   </td>
                  //                   <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                  //                     {item.bannerType}
                  //                   </td>
                  //                   <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                  //                     {item.bannerType}
                  //                   </td>
                  //                   <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                  //                     {item.bannerType}
                  //                   </td>
                  //                   <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                  //                     {item.bannerType}
                  //                   </td>
                  //                 </tr>
                  //               ))
                  //             ) : (
                  //               <NoDataFound />
                  //             )}
                  //           </tbody>
                  //         )}
                  //       </table>
                  //     </div>
                  //   </div>
                  //   {/* <Pagination /> */}
                  //   <div className="flex justify-between items-center border-x-0 border-t border-lineColor px-2 md:px-3 py-1 bg-white">
                  //     <div className="sm:block sm:opacity-100 text-start hidden">
                  //       <p className="text-font14 font-normal text-textColor py-2">
                  //         Showing 1 to 10 of results
                  //       </p>
                  //     </div>
                  //     <div className="flex justify-end items-center gap-2 min-h-[37px]">
                  //       <button
                  //         type="button"
                  //         className="cursor-pointer capitalize text-black inline-flex justify-center underline-offset-2 underline hover:text-redColor items-center text-small"
                  //       >
                  //         view all
                  //       </button>
                  //     </div>
                  //   </div>
                  // </div>
                  <></>
                )}
                <DashboardTable
                  setFundRequestOpenModal={setFundRequestOpenModal}
                  setApproveRejectPayload={setApproveRejectPayload}
                  setApproveRejectMethod={setApproveRejectMethod}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TableSection;
