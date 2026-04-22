"use client";
import InputTable from "@/component/FormField/InputTable";
import React from "react";
import { AiOutlineCloseCircle } from "react-icons/ai";
interface Props {
  walletModal: boolean;
  setWalletModal: React.Dispatch<React.SetStateAction<boolean>>;
}
const WalletModal = ({ setWalletModal, walletModal }: Props) => {
  return (
    <>
      {walletModal && (
        <div className=" overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative  w-full max-w-[350px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md">
              <div className="flex items-center justify-between px-3 py-3 w-full bg-grayColor rounded-t-md border-b border-lineColor">
                <p className="text-textColor text-font16 font-semibold uppercase">
                  Move to main wallet
                </p>
                <AiOutlineCloseCircle
                  className="text-redColor size-5 cursor-pointer"
                  onClick={() => setWalletModal(false)}
                />
              </div>
              <form>
                <div className="p-3 md:p-3 !pb-0 w-full">
                  <InputTable
                    type="number"
                    label="Amount"
                    InputName="amount"
                    placeholder="enter Amount"
                    mandatory={true}
                  />
                </div>
                <div className="relative w-full justify-center flex gap-x-1.5 md:gap-x-3 border-t border-lineColor py-[10px] px-3">
                  <button type="submit" className="redBtn">
                    submit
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

export default WalletModal;
