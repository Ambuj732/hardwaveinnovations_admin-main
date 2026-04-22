"use client";
import InputTable from "@/component/FormField/InputTable";
import SelectInput from "@/component/FormField/SelectInput";
import React from "react";
import { AiOutlineCloseCircle } from "react-icons/ai";
interface Props {
  beneficiary: boolean;
  setBeneficiary: React.Dispatch<React.SetStateAction<boolean>>;
}
const options = [
  { value: "chocolate", label: "Chocolate" },
  { value: "strawberry", label: "Strawberry" },
  { value: "vanilla", label: "Vanilla" },
];
const AddBenificiaryModal = ({ setBeneficiary, beneficiary }: Props) => {
  return (
    <>
      {beneficiary && (
        <div className=" overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative  w-full max-w-[380px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md">
              <div className="flex items-center justify-between px-3 py-3 w-full bg-grayColor rounded-t-md border-b border-lineColor">
                <p className="text-textColor text-font16 font-semibold uppercase">
                  Add Beneficiary
                </p>
                <AiOutlineCloseCircle
                  className="text-redColor size-5 cursor-pointer"
                  onClick={() => setBeneficiary(false)}
                />
              </div>
              <form className="w-full p-3 pb-0">
                <InputTable
                  type="text"
                  label="Contact Number"
                  placeholder="enter Contact Number"
                  disabled={true}
                  InputName="mobileName"
                />
                <SelectInput
                  option={options}
                  label="Select bank"
                  placeholder="Select bank"
                  InputName="bannerType"
                  mandatory={true}
                />
                <InputTable
                  type="text"
                  label="IFSC Code"
                  placeholder="enter IFSC Code"
                  InputName="mobileName"
                  mandatory={true}
                />
                <InputTable
                  type="text"
                  label="Account Number"
                  placeholder="enter Account Number"
                  InputName="mobileName"
                  mandatory={true}
                />
                <div className="w-full mb-4">
                  <button
                    type="button"
                    className="rounded-[3px] bg-lightRed px-4 py-[6px] text-white uppercase text-font13 font-medium cursor-pointer mb-1"
                  >
                    verify 1
                  </button>
                  <p className="text-lightRed text-font13 font-medium">
                    ₹ is applicable for verification.
                  </p>
                </div>
                <InputTable
                  type="text"
                  label="Account Holder Name"
                  placeholder="enter Account Holder Name"
                  InputName="mobileName"
                  mandatory={true}
                />
              </form>
            </div>
            <div className="relative w-full mt-2 justify-center flex gap-x-1.5 md:gap-x-3 border-t border-lineColor py-[10px] px-3">
              <button
                type="button"
                className="redBtn"
                onClick={() => setBeneficiary(false)}
              >
                cancel
              </button>
              <button type="button" className="redBtn">
                submit
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AddBenificiaryModal;
