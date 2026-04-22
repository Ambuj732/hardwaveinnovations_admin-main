"use client";
import Image from "next/image";
import { AiOutlineCloseCircle } from "react-icons/ai";
import { LuDownload } from "react-icons/lu";
import { PiPrinterThin } from "react-icons/pi";
import logo from "@/img/logo.svg";
interface Props {
  printMdl: boolean;
  setPrintMdl: React.Dispatch<React.SetStateAction<boolean>>;
}
const PayoutPrintModal = ({ printMdl, setPrintMdl }: Props) => {
  return (
    <>
      {printMdl && (
        <div className=" overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-textColor/60 transition-opacity duration-700 ">
          <div className="max-w-[600px] w-full bg-white border-s border-lineColor fixed h-full top-0 right-0 bottom-0">
            <div className="bg-lineColor px-4 py-2">
              <div className="flex items-center justify-between">
                <p className="text-textColor text-font15 font-medium capitalize">
                  Payout Payment Receipt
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
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border border-lineColor w-1/2">
                      Account Number
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] border border-lineColor w-1/2">
                      10225231905
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border border-lineColor w-1/2">
                      Bene Name
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] border border-lineColor w-1/2">
                      Mr. Chauhan Yagnesh Kumar Kaushik Bhai
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border border-lineColor w-1/2">
                      Bank Name
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] border border-lineColor w-1/2">
                      IDFC FIRST Bank
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border border-lineColor w-1/2">
                      IFSC Code
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] border border-lineColor w-1/2">
                      IDFB0042268
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border border-lineColor w-1/2">
                      Transaction ID
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] border border-lineColor w-1/2">
                      rB4QTqiqzUYs
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border border-lineColor w-1/2">
                      Amount
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] border border-lineColor w-1/2">
                      1
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border border-lineColor w-1/2">
                      RRN
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] border border-lineColor w-1/2">
                      521117935576
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border border-lineColor w-1/2">
                      Sender Mobile
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] border border-lineColor w-1/2">
                      9725250740 (yagnesh chauhan)
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border border-lineColor w-1/2">
                      Date
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] border border-lineColor w-1/2">
                      30 July 2025 11:34
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border border-lineColor w-1/2">
                      Status
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] border border-lineColor w-1/2">
                      SUCCESS
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border border-lineColor w-1/2">
                      Agent Info
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] border border-lineColor w-1/2">
                      RT50001 (CHAUHAN HITESHKUMAR RAJUBHAI)
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border border-lineColor w-1/2">
                      Agent Mobile
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] border border-lineColor w-1/2">
                      8849279590
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border border-lineColor w-1/2">
                      Shop Name
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] border border-lineColor w-1/2">
                      koffeekodes
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border border-lineColor w-1/2">
                      Transfer Mode
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] border border-lineColor w-1/2">
                      imps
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

export default PayoutPrintModal;
