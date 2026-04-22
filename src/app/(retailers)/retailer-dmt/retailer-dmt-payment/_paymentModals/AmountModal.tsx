"use client";
import RetailersInputButton from "@/app/(retailers)/_components/global_components/RetailersInputButton";
import React from "react";
import BankInfo from "./BankInfo";
interface Props {
  amtModal: boolean;
  setAmtModal: React.Dispatch<React.SetStateAction<boolean>>;
}
const AmountModal = ({ amtModal, setAmtModal }: Props) => {
  return (
    <>
      {amtModal && (
        <div className=" overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative  w-full max-w-[600px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md">
              <BankInfo />
              <div className="w-full p-3 pt-0">
                <h5 className="text-font14 font-semibold text-textColor capitalize mb-2">
                  Payment Conformation
                </h5>
                <div className="grid grid-cols-12 gap-x-2 mb-3">
                  <div className="col-span-full md:col-span-5">
                    <div className="flex items-center w-full border h-[38px] border-lineColor rounded-[3px] md:mb-0 mb-3">
                      <p className="border-e border-lineColor px-2 py-2 text-textColor text-font14 font-medium">
                        DMT (F)
                      </p>
                      <p className=" px-2 py-1 text-textColor text-font14 font-medium">
                        ₹ 5000
                      </p>
                    </div>
                  </div>
                  <div className="col-span-8 md:col-span-5 md:mb-0 mb-3">
                    <RetailersInputButton placeholder="Enter OTP" />
                  </div>
                  <div className="col-span-4 md:col-span-2">
                    <button type="button" className="redBtn">
                      Submit
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-x-3 w-full border-t border-lineColor p-2">
                <button
                  type="button"
                  className="redBtn"
                  onClick={() => setAmtModal(!amtModal)}
                >
                  Cancel
                </button>
                <button type="button" className="redBtn">
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AmountModal;
