"use client";
import React from "react";

const ReceiptModalTable = () => {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between w-full border border-lineColor border-b-0 px-3 py-2">
        <h5 className="text-textColor text-font13 md:text-font15 font-semibold uppercase">
          Transaction Info
        </h5>
        <h5 className="text-textColor text-font13 md:text-font15 font-semibold uppercase">
          Type: <span>IMPSK2</span>
        </h5>
      </div>
      <div className="overflow-auto whitespace-nowrap h-full shadow-inner horizontal-scroll relative">
        <table className="w-full">
          <thead className="w-full bg-TableHeader/70">
            <tr>
              <th className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-start border border-lineColor">
                SR NO
              </th>
              <th className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-start border border-lineColor">
                TXN ID
              </th>
              <th className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-start border border-lineColor">
                TRANSACTION DATE
              </th>
              <th className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-start border border-lineColor">
                RRN/UTR
              </th>
              <th className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-start border border-lineColor">
                STATUS
              </th>
              <th className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-start border border-lineColor">
                AMOUNT
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-collapse hover:bg-grayColor/50 border-b border-lineColor">
              <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor border border-lineColor">
                01
              </td>
              <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor border border-lineColor">
                TX2547895665
              </td>
              <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor border border-lineColor">
                2023-04-01 21:05:18
              </td>
              <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor border border-lineColor">
                14578956458
              </td>
              <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor border border-lineColor">
                Success
              </td>
              <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor border border-lineColor">
                5000
              </td>
            </tr>
            <tr className="border-collapse hover:bg-grayColor/50 border-b border-lineColor">
              <td
                colSpan={5}
                className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor border border-lineColor font-semibold text-end"
              >
                Total Amount
              </td>
              <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor border border-lineColor font-semibold">
                100
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReceiptModalTable;
