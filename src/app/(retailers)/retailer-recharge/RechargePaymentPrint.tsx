"use client";
import { AiOutlineCloseCircle } from "react-icons/ai";
import { LuDownload } from "react-icons/lu";
import { PiPrinterThin } from "react-icons/pi";
interface Props {
  printMdl: boolean;
  setPrintMdl: React.Dispatch<React.SetStateAction<boolean>>;
}
const RechargePaymentPrint = ({ printMdl, setPrintMdl }: Props) => {
  return (
    <>
      {printMdl && (
        <div className=" overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-textColor/60 transition-opacity duration-700 ">
          <div className="max-w-[600px] w-full bg-white border-s border-lineColor fixed h-full top-0 right-0 bottom-0">
            <div className="bg-lineColor px-4 py-2">
              <div className="flex items-center justify-between">
                <p className="text-textColor text-font15 font-medium capitalize">
                  recharge Payment Receipt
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
                      className="text-font15 text-textColor font-semibold capitalize text-center px-3 py-[6px]  border border-lineColor"
                    >
                      Transaction Payment Receipt
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border-e border-lineColor w-1/2">
                      Service Provider
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] w-1/2">
                      TCPL RECHARGE
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border-e border-lineColor w-1/2">
                      Service Number
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] w-1/2">
                      8469397846
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border-e border-lineColor w-1/2">
                      Transaction ID
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] w-1/2">
                      SkPMR_488799
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border-e border-lineColor w-1/2">
                      Time
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] w-1/2">
                      14/07/2025 10:38 AM
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border-e border-lineColor w-1/2">
                      Recharge Amount
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] w-1/2">
                      Rs. 10.000
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border-e border-lineColor w-1/2">
                      Surcharge
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] w-1/2">
                      Rs. 0.00
                    </td>
                  </tr>
                  <tr>
                    <td className="text-font14 text-textColor font-normal capitalize text-start px-3 py-[6px] border-e border-lineColor w-1/2">
                      Net Amount
                    </td>
                    <td className="text-font13 text-textColor font-semibold capitalize text-start px-3 py-[6px] w-1/2">
                      Rs. 10.000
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

export default RechargePaymentPrint;
