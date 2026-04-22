"use client";
import OtpVerification from "@/component/FormField/OtpVerification";
import React from "react";
interface Props {
  verifyOtp: boolean;
  setVerifyOtp: React.Dispatch<React.SetStateAction<boolean>>;
}
const VerifyPayoutOtp = ({ verifyOtp, setVerifyOtp }: Props) => {
  return (
    <>
      {verifyOtp && (
        <div className=" overflow-y-auto overflow-x-hidden p-2 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative  w-full max-w-[400px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md">
              <div className="flex items-center justify-between px-3 py-3 w-full bg-grayColor rounded-t-md border-b border-lineColor">
                <p className="text-textColor text-font16 font-semibold uppercase">
                  Verify OTP
                </p>
              </div>
              <form className="w-full mx-auto text-center p-4">
                <p className="text-textColor text-font20 text-center font-semibold mb-2">
                  Verify Your Otp
                </p>
                <p className="text-textColor text-font14 font-normal mb-1">
                  We have sent you a code in your phone number
                </p>
                <div className="flex justify-center text-center items-center w-full mx-auto relative">
                  <OtpVerification inputname="otp" />
                </div>
                <p className="text-textColor text-font14 font-semibold mb-1">
                  If you don&apos;t receive the code!
                  <button
                    type="button"
                    className="text-redColor cursor-pointer bg-transparent outline-none ms-1"
                  >
                    Resend
                  </button>
                </p>
              </form>
              <div className="flex items-center gap-x-3 w-full border-t border-lineColor p-2">
                <button
                  type="button"
                  className="redBtn"
                  onClick={() => setVerifyOtp(!verifyOtp)}
                >
                  Cancel
                </button>
                <button type="button" className="redBtn">
                  Verify OTP
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default VerifyPayoutOtp;
