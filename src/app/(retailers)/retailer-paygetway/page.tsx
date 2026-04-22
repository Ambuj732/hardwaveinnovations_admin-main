"use client";
import InputTable from "@/component/FormField/InputTable";
import RetailersBreadcrumb from "../_components/global_components/RetailersBreadcrumb";
import InputFile from "@/component/FormField/InputFile";
import CashFreeTable from "./CashFreeTable";
import VerifyOTPModal from "./VerifyOTPModal";
import { useState } from "react";

const Page = () => {
  const [otpMdl, setOtpMdl] = useState(false);
  return (
    <div className="w-full h-full">
      <RetailersBreadcrumb
        firstLink="Retailer /"
        mainLink="Cashfree"
        title="cashfree"
      />
      <VerifyOTPModal setVerifyOtp={setOtpMdl} verifyOtp={otpMdl} />
      <div className="overflow-auto h-[calc(100%-38px)] md:h-[calc(100%-59px)] relative horizontal-scroll">
        <div className="grid grid-cols-12 h-full ">
          <div className="col-span-full md:col-span-5 lg:col-span-4 xl:col-span-3 md:h-full md:overflow-auto">
            <form className="h-full overflow-auto horizontal-scroll relative w-full border-t md:border-t-0 md:border-e border-lineColor p-3">
              <h6 className="text-textColor text-font16 font-semibold capitalize mb-2">
                Customer Information
              </h6>
              <InputTable
                type="number"
                label="Mobile Number"
                placeholder="enter Mobile Number"
                mandatory={true}
              />
              <InputTable
                type="text"
                label="pan number"
                placeholder="enter pan number"
                mandatory={true}
              />
              <InputFile
                type="file"
                label="Upload Aadhaar (Front)"
                mandatory={true}
              />
              <InputFile
                type="file"
                label="Upload Aadhaar (Back)"
                mandatory={true}
              />
              <InputFile type="file" label="Upload pan" mandatory={true} />
              <div className="w-full">
                <button type="button" className="redBtn !w-auto !px-6">
                  next
                </button>
              </div>
            </form>
          </div>
          <div className="col-span-full md:col-span-7 lg:col-span-8 xl:col-span-9 md:h-full md:overflow-auto">
            <CashFreeTable />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
