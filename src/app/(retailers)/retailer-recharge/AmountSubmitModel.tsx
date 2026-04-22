"use client";
import React from "react";
import { AiOutlineCloseCircle } from "react-icons/ai";

interface Props {
  rechargeAmtModal: boolean;
  setRechargeAmtModal: React.Dispatch<React.SetStateAction<boolean>>;
}
const AmountSubmitModel = ({
  setRechargeAmtModal,
  rechargeAmtModal,
}: Props) => {
  return (
    <>
      {rechargeAmtModal && (
        <div className=" overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative  w-full max-w-[380px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md">
              <div className="flex items-center justify-between px-3 py-[10px] w-full bg-grayColor rounded-t-md border-b border-lineColor">
                <p className="text-textColor text-font16 font-semibold uppercase">
                  confirm recharge amount
                </p>
                <AiOutlineCloseCircle
                  className="text-redColor size-5 cursor-pointer"
                  onClick={() => setRechargeAmtModal(false)}
                />
              </div>
              <form>
                <div className="p-3 md:p-3 w-full">
                  <div className="grid grid-cols-2 mb-2">
                    <p className="text-textColor capitalize font-normal text-font14">
                      Customer Number :
                    </p>
                    <p className="text-textColor capitalize font-semibold text-font14">
                      8566778547
                    </p>
                  </div>
                  <div className="grid grid-cols-2 mb-2">
                    <p className="text-textColor capitalize font-normal text-font14">
                      SIM :
                    </p>
                    <p className="text-textColor capitalize font-semibold text-font14">
                      JIO
                    </p>
                  </div>
                  <div className="grid grid-cols-2">
                    <p className="text-textColor capitalize font-normal text-font14">
                      amount :
                    </p>
                    <p className="text-textColor capitalize font-semibold text-font14">
                      ₹0.00
                    </p>
                  </div>
                </div>
                <div className="relative w-full justify-center flex gap-x-1.5 md:gap-x-3 border-t border-lineColor py-[10px] px-3">
                  <button
                    type="button"
                    className="redBtn"
                    onClick={() => setRechargeAmtModal(false)}
                  >
                    cancel
                  </button>

                  <button type="submit" className="redBtn">
                    confirm
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AmountSubmitModel;
