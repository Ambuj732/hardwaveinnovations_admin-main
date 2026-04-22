"use client";
import InputTable from "@/component/FormField/InputTable";
import React from "react";
import { AiOutlineCloseCircle } from "react-icons/ai";
interface Props {
  customerMdl: boolean;
  setCustomerMdl: React.Dispatch<React.SetStateAction<boolean>>;
}

const RegisteringCustomerModal = ({ setCustomerMdl, customerMdl }: Props) => {
  return (
    <>
      {customerMdl && (
        <div className=" overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative w-full max-w-[350px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md">
              <div className="flex items-center justify-between px-3 py-3 w-full bg-grayColor rounded-t-md border-b border-lineColor">
                <p className="text-textColor text-font16 font-semibold uppercase">
                  Enter Customer Details
                </p>
                <AiOutlineCloseCircle
                  className="text-redColor size-5 cursor-pointer"
                  onClick={() => setCustomerMdl(false)}
                />
              </div>
              <form className="w-full p-4 pb-0">
                <InputTable
                  type="text"
                  label="First Name"
                  placeholder="enter First Name"
                  mandatory={true}
                  InputName="firstName"
                />

                <InputTable
                  type="text"
                  label="Last Name"
                  placeholder="enter Last Name"
                  InputName="mobileName"
                  mandatory={true}
                />
                <InputTable
                  type="text"
                  label="Contact Number"
                  placeholder="enter Contact Number"
                  InputName="mobileName"
                  mandatory={true}
                  disabled={true}
                />
                <InputTable
                  type="text"
                  label="Zip Code"
                  placeholder="enter Zip Code"
                  InputName="mobileName"
                  mandatory={true}
                />
              </form>
            </div>
            <div className="relative w-full mt-2 justify-center flex gap-x-1.5 md:gap-x-3 border-t border-lineColor py-[10px] px-3">
              <button type="button" className="redBtn">
                Add Customer
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default RegisteringCustomerModal;
