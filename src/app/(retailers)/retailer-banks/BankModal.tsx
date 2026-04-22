"use client";
import InputTable from "@/component/FormField/InputTable";
import SelectInput from "@/component/FormField/SelectInput";
import loader from "@/img/btnLoader.gif";
import Image from "next/image";
import React from "react";
import { AiOutlineCloseCircle } from "react-icons/ai";
const options = [
  { value: "chocolate", label: "Chocolate" },
  { value: "strawberry", label: "Strawberry" },
  { value: "vanilla", label: "Vanilla" },
];
interface Props {
  bankModal: boolean;
  setBankModal: React.Dispatch<React.SetStateAction<boolean>>;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}

const BankModal = ({ setBankModal, bankModal, loading }: Props) => {
  return (
    <>
      {bankModal && (
        <div className=" overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative  w-full max-w-[350px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md">
              <div className="flex items-center justify-between px-3 py-3 w-full bg-grayColor rounded-t-md border-b border-lineColor">
                <p className="text-textColor text-font16 font-semibold uppercase">
                  Add Bank Details
                </p>
                <AiOutlineCloseCircle
                  className="text-redColor size-5 cursor-pointer"
                  onClick={() => setBankModal(false)}
                />
              </div>
              <div className="p-3 md:p-5 w-full">
                <form className="w-full">
                  <SelectInput
                    option={options}
                    label="Select Bank"
                    placeholder="Select Bank"
                    InputName="bannerType"
                    mandatory={true}
                  />
                  <InputTable
                    type="text"
                    label="IFSC Code"
                    placeholder="Enter IFSC Code"
                    InputName="title"
                    mandatory={true}
                  />
                  <InputTable
                    type="text"
                    label="Branch Name"
                    placeholder="Enter Branch Name"
                    InputName="title"
                    mandatory={true}
                  />
                  <InputTable
                    type="text"
                    label="Account Type"
                    placeholder="Enter Account Type"
                    InputName="title"
                    mandatory={true}
                  />
                  <InputTable
                    type="text"
                    label="Account Number"
                    placeholder="Enter Account Number"
                    InputName="title"
                    mandatory={true}
                  />
                  <div className="relative w-full mt-5 justify-center flex gap-x-3">
                    <button
                      type="button"
                      className="redBtn"
                      onClick={() => setBankModal(!bankModal)}
                    >
                      cancel
                    </button>
                    <button type="submit" className="redBtn">
                      <div className="flex justify-center items-center">
                        {loading ? (
                          <Image
                            unoptimized={true}
                            src={loader}
                            alt="loader"
                            width={0}
                            height={0}
                            className="md:w-[21px] md:h-[21px] w-[18px] h-[18px]"
                          />
                        ) : (
                          "submit"
                        )}
                      </div>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BankModal;
