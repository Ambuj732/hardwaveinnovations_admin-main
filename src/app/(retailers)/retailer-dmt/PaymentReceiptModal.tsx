"use client";
import Image from "next/image";
import React from "react";
import logo from "@/img/logo.svg";
import ReceiptModalTable from "./ReceiptModalTable";
interface Props {
  PayReceipt: boolean;
  setPayReceipt: React.Dispatch<React.SetStateAction<boolean>>;
}
const PaymentReceiptModal = ({ setPayReceipt, PayReceipt }: Props) => {
  return (
    <>
      {PayReceipt && (
        <div className=" overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative  w-full max-w-[800px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md p-4 pb-0">
              <div className="w-full border border-lineColor  mb-2">
                <div className="w-full flex items-center justify-between border-b px-3 py-2 border-lineColor bg-grayColor ">
                  <div className="relative hidden md:block">
                    <Image
                      src={logo}
                      width={0}
                      height={0}
                      alt=""
                      className="max-w-[150px] w-full"
                    />
                  </div>
                  <div className="relative">
                    <p className="text-textColor text-font14 font-medium text-start md:text-end">
                      Sender Name :
                      <span className="md:text-font16 font-semibold ms-1">
                        BAJRANGLAL TETARWAL
                      </span>
                    </p>
                    <p className="text-textColor text-font14 font-medium text-start md:text-end">
                      Sender Mo :
                      <span className="md:text-font16 font-semibold ms-1">
                        9958698569
                      </span>
                    </p>
                  </div>
                </div>
                <p className="text-textColor text-font16 font-semibold uppercase text-center py-2">
                  Transaction Payment Receipt
                </p>
                <div className="overflow-auto whitespace-nowrap h-full shadow-inner horizontal-scroll relative">
                  <table className="w-full">
                    <tr>
                      <td>
                        <div className="flex w-full items-center justify-between">
                          <p className="text-textColor w-full text-font13 font-normal px-2 py-[6px] border-t border-lineColor">
                            Agent Name
                          </p>
                          <p className="text-textColor w-full text-font13 font-semibold text-end px-2 py-[6px] border-e border-t border-lineColor">
                            Viraj Nareshbhai Butani
                          </p>
                        </div>
                      </td>
                      <td>
                        <div className="flex w-full items-center justify-between">
                          <p className="text-textColor w-full text-font13 font-normal px-2 py-[6px] border-t border-lineColor">
                            Beneficiary Name
                          </p>
                          <p className="text-textColor w-full text-font13 font-semibold text-end px-2 py-[6px]  border-t border-lineColor">
                            Viraj Nareshbhai Butani
                          </p>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <div className="flex w-full items-center justify-between">
                          <p className="text-textColor w-full text-font13 font-normal px-2 py-[6px] border-t border-lineColor">
                            Shop name
                          </p>
                          <p className="text-textColor  w-full text-font13 font-semibold text-end px-2 py-[6px] border-e border-t border-lineColor">
                            Nareshbhai Butani
                          </p>
                        </div>
                      </td>
                      <td>
                        <div className="flex w-full items-center justify-between">
                          <p className="text-textColor w-full text-font13 font-normal px-2 py-[6px] border-t border-lineColor">
                            Bank Name
                          </p>
                          <p className="text-textColor w-full text-font13 font-semibold text-end px-2 py-[6px]  border-t border-lineColor">
                            ICICI Bank
                          </p>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <div className="flex w-full items-center justify-between">
                          <p className="text-textColor w-full text-font13 font-normal px-2 py-[6px] border-t border-lineColor">
                            Agent Mobile
                          </p>
                          <p className="text-textColor w-full text-font13 font-semibold text-end px-2 py-[6px] border-e border-t border-lineColor">
                            8849279590
                          </p>
                        </div>
                      </td>
                      <td>
                        <div className="flex w-full items-center justify-between">
                          <p className="text-textColor w-full text-font13 font-normal px-2 py-[6px]  border-t border-lineColor">
                            A/C No
                          </p>
                          <p className="text-textColor w-full text-font13 font-semibold text-end px-2 py-[6px] border-e border-t border-lineColor">
                            8849279590
                          </p>
                          <p className="text-textColor w-full text-font13 font-normal px-2 py-[6px]  border-t border-lineColor">
                            IFSC Code
                          </p>
                          <p className="text-textColor w-full text-font13 font-semibold text-end px-2 py-[6px]  border-t border-lineColor">
                            ICICI2201D
                          </p>
                        </div>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>

              <ReceiptModalTable />
            </div>
            <div className="relative w-full mt-4 justify-center flex gap-x-1.5 md:gap-x-3 border-t border-lineColor py-[10px] px-3">
              <button
                type="button"
                className="redBtn"
                onClick={() => setPayReceipt(!PayReceipt)}
              >
                close
              </button>
              <button type="button" className="redBtn">
                print
              </button>
              <button type="button" className="redBtn">
                download
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PaymentReceiptModal;
