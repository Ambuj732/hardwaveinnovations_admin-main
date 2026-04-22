"use client";
import InputTable from "@/component/FormField/InputTable";
import React, { useState } from "react";
import RegisteringCustomerModal from "./RegisteringCustomerModal";

const PayoutMobileInput = () => {
  const [verify, setVerify] = useState(false);
  return (
    <>
      {/* <VerifyPayoutOtp setVerifyOtp={setVerify} verifyOtp={verify} /> */}
      <RegisteringCustomerModal
        setCustomerMdl={setVerify}
        customerMdl={verify}
      />
      <div className="max-w-[300px] w-full">
        <div className="relative w-full">
          <div className="flex items-center w-full gap-x-3">
            <InputTable
              type="number"
              label="Mobile Number"
              placeholder="enter Mobile Number"
              mandatory={true}
            />
            <button
              type="submit"
              className="redBtn !w-auto mt-[26px] mb-4"
              onClick={() => setVerify(!verify)}
            >
              submit
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default PayoutMobileInput;
