"use client";
import Image from "next/image";
import { AiOutlineCloseCircle } from "react-icons/ai";
import logo from "@/img/logo.svg";
import { PiPrinterThin } from "react-icons/pi";
import { LuDownload } from "react-icons/lu";
interface Props {
  printMdl: boolean;
  setPrintMdl: React.Dispatch<React.SetStateAction<boolean>>;
}
const BbpsPaymentPrint = ({ printMdl, setPrintMdl }: Props) => {
  return (
    <>
      {printMdl && (
        <div className=" overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-textColor/60 transition-opacity duration-700 ">
          <div className="max-w-[720px] w-full bg-white border-s border-lineColor fixed h-full top-0 right-0 bottom-0">
            <div className="bg-lineColor px-4 py-2">
              <div className="flex items-center justify-between">
                <p className="text-textColor text-font15 font-medium capitalize">
                  bbps Payment Receipt
                </p>
                <AiOutlineCloseCircle
                  className="text-redColor size-5 cursor-pointer"
                  onClick={() => setPrintMdl(false)}
                />
              </div>
            </div>
            <div className="flex items-center justify-center w-full px-3 py-3 gap-x-3">
              <button
                type="button"
                className="redBtn !w-auto !px-5 flex items-center gap-x-2"
              >
                <PiPrinterThin className="text-white size-5" /> Print
              </button>
              <button
                type="button"
                className="redBtn !w-auto !px-5 flex items-center gap-x-2"
              >
                <LuDownload className="text-white size-5" /> Download
              </button>
            </div>
            <div className="w-full h-[calc(100%-107px)] p-3 pt-0">
              <div className="overflow-auto whitespace-nowrap h-full shadow-inner horizontal-scroll relative">
                <table className="w-full border border-lineColor">
                  <tr>
                    <td
                      colSpan={2}
                      className="border border-lineColor px-3 py-1"
                    >
                      <Image
                        src={logo}
                        width={0}
                        height={0}
                        alt=""
                        className="max-w-[150px] w-full"
                      />
                    </td>
                  </tr>
                  <tr>
                    <td
                      colSpan={2}
                      className="text-font15 text-textColor font-semibold capitalize text-center px-3 py-[6px]  border border-lineColor"
                    >
                      Transaction Payment Receipt
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border-e border-lineColor w-1/2">
                      Retailer Name/Contact Number
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] w-1/2">
                      CHAUHAN HITESHKUMAR RAJUBHAI / 8849279590
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border-e border-lineColor w-1/2">
                      Consumer Name/Contact Number
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] w-1/2">
                      HITESHKUMAR CHAUHAN / 8849279590
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border-e border-lineColor w-1/2">
                      Transaction Date
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] w-1/2">
                      09/07/2025 03:24 PM
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border-e border-lineColor w-1/2">
                      Transaction ID
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] w-1/2">
                      S2E16CPQ0160NFK1FFQJRPNR9LP51901524
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border-e border-lineColor w-1/2">
                      Biller Name
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] w-1/2">
                      ICICI Credit card
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border-e border-lineColor w-1/2">
                      Biller ID
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] w-1/2">
                      ICIC00000NATSI
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border-e border-lineColor w-1/2">
                      Consumer Account Number
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] w-1/2">
                      xxxxxxxxxxxx
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border-e border-lineColor w-1/2">
                      Bill Date
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] w-1/2">
                      2024-11-20
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border-e border-lineColor w-1/2">
                      Payment Reference ID
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] w-1/2">
                      S2E16CPQ0160NFK1FFQJRPNR9LP51901524
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border-e border-lineColor w-1/2">
                      BBPS Transaction Reference ID
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] w-1/2">
                      CC015190CBAA02700478
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border-e border-lineColor w-1/2">
                      Payment Mode
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] w-1/2">
                      Cash
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border-e border-lineColor w-1/2">
                      Amount
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] w-1/2">
                      1
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border-e border-lineColor w-1/2">
                      Customer Convenience Fee
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] w-1/2">
                      0
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border-e border-lineColor w-1/2">
                      Total Amount
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] w-1/2">
                      1
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border-e border-lineColor w-1/2">
                      Bill Number
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] w-1/2">
                      xxxxxxxxxx
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border-e border-lineColor w-1/2">
                      Bill Period
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] w-1/2">
                      NA
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border-e border-lineColor w-1/2">
                      Payment Method
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] w-1/2">
                      Cash
                    </td>
                  </tr>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BbpsPaymentPrint;
