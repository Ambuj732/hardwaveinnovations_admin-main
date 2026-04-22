"use client";
import InputFetchBtn from "@/component/FormField/InputFetchBtn";
import InputTable from "@/component/FormField/InputTable";
import React, { useState } from "react";
import { AiOutlineCloseCircle } from "react-icons/ai";
import CustomRadioButton from "./CustomRadioButton";
interface Props {
  Transfer: boolean;
  setTransfer: React.Dispatch<React.SetStateAction<boolean>>;
}
const BalanceTransferModal = ({ setTransfer, Transfer }: Props) => {
  const [radioBntCustom, setRadioBntCustom] = useState(false);
  return (
    <>
      {Transfer && (
        <div className=" overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative  w-full max-w-[480px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md">
              <div className="flex items-center justify-between px-3 py-3 w-full bg-grayColor rounded-t-md border-b border-lineColor">
                <p className="text-textColor text-font16 font-semibold uppercase">
                  quick Transfer
                </p>
                <AiOutlineCloseCircle
                  className="text-redColor size-5 cursor-pointer"
                  onClick={() => setTransfer(false)}
                />
              </div>
              <form>
                <div className="p-3 md:p-4 !pb-0 w-full">
                  <div className="flex items-center justify-start w-full gap-x-2.5 mb-4">
                    <CustomRadioButton
                      title="Cashin"
                      amount="1520"
                      onchangeRadio={() => setRadioBntCustom(!radioBntCustom)}
                      radio={radioBntCustom}
                    />
                    <CustomRadioButton
                      title="PG Balance"
                      amount="1520"
                      radio={radioBntCustom}
                      onchangeRadio={() => setRadioBntCustom(!radioBntCustom)}
                    />
                  </div>

                  <InputFetchBtn
                    label="User Unique ID"
                    placeholder="enter User Unique ID"
                    type="text"
                    InputName="id"
                    mandatory={true}
                  />
                  <div className="w-full mb-4 border border-lineColor rounded-[5px] overflow-hidden ">
                    <h5 className="text-textColor font-medium capitalize text-font15 px-3 py-2 bg-lineColor/50 border-b border-lineColor">
                      Member Details
                    </h5>
                    <div className="w-full px-3 py-2">
                      <div className="flex items-center justify-between w-full mb-2">
                        <p className="text-font14 font-normal capitalize">
                          Name
                        </p>
                        <p className="text-font14 font-medium capitalize">
                          govinda krishna tate
                        </p>
                      </div>
                      <div className="flex items-center justify-between w-full mb-2">
                        <p className="text-font14 font-normal capitalize">
                          Mobile Number
                        </p>
                        <p className="text-font14 font-medium capitalize">
                          8758587142
                        </p>
                      </div>
                      <div className="flex items-center justify-between w-full">
                        <p className="text-font14 font-normal capitalize">
                          user id
                        </p>
                        <p className="text-font14 font-medium capitalize">
                          RT50001
                        </p>
                      </div>
                    </div>
                  </div>
                  <InputTable
                    type="number"
                    label="Amount"
                    placeholder="enter Amount"
                    InputName="amount"
                    mandatory={true}
                  />
                </div>
                <div className="relative w-full justify-center flex gap-x-1.5 md:gap-x-3 border-t border-lineColor py-[10px] px-3">
                  <button
                    type="button"
                    className="redBtn"
                    onClick={() => setTransfer(false)}
                  >
                    cancel
                  </button>
                  <button type="button" className="redBtn">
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

export default BalanceTransferModal;
