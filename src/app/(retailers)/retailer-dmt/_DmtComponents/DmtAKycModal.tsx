"use client";
import Image from "next/image";
import React from "react";
import { AiOutlineCloseCircle } from "react-icons/ai";
import InputTable from "@/component/FormField/InputTable";
import TextArea from "@/component/FormField/TextArea";
import mantra from "@/img/mantraImg.png";
import access from "@/img/access.png";

interface Props {
  kycModal: boolean;
  setKycModal: React.Dispatch<React.SetStateAction<boolean>>;
}
const DmtAKycModal = ({ setKycModal, kycModal }: Props) => {
  return (
    <>
      {kycModal && (
        <div className=" overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative  w-full max-w-[380px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md">
              <div className="flex items-center justify-between px-3 py-[10px] w-full bg-grayColor rounded-t-md border-b border-lineColor">
                <p className="text-textColor text-font16 font-semibold uppercase">
                  Dmt KYC
                </p>
                <AiOutlineCloseCircle
                  className="text-redColor size-5 cursor-pointer"
                  onClick={() => setKycModal(false)}
                />
              </div>
              <form>
                <div className="p-3 md:p-3 w-full">
                  <InputTable
                    label="Mobile Number"
                    placeholder="enter Mobile Number"
                    disabled={true}
                    InputName="mobileName"
                  />
                  <InputTable
                    label="Aadhaar Number"
                    placeholder="enter Aadhaar Number"
                    InputName="mobileName"
                    mandatory={true}
                  />
                  <InputTable
                    label="first name"
                    placeholder="enter first name"
                    InputName="mobileName"
                    mandatory={true}
                  />
                  <InputTable
                    label="last name"
                    placeholder="enter last name"
                    InputName="mobileName"
                    mandatory={true}
                  />
                  <TextArea
                    label="Address"
                    placeholder="Enter Address"
                    mandatory={true}
                    InputName="address"
                    ClassName="!mb-1"
                  />
                  <h5 className="text-textColor text-font15 font-semibold capitalize mb-2">
                    Select RD Service
                  </h5>
                  <div className="flex items-center w-full gap-x-2.5 mb-4">
                    <button
                      type="button"
                      className={`bg-redColor text-white px-4 py-1 text-font14 font-normal cursor-pointer rounded-[3px] capitalize`}
                    >
                      Mantra
                    </button>
                    <button
                      type="button"
                      className={`bg-redColor text-white px-4 py-1 text-font14 font-normal cursor-pointer rounded-[3px] capitalize`}
                    >
                      access
                    </button>
                  </div>
                  <div className="flex items-center w-full gap-x-2.5">
                    <div className="grid grid-cols-3 gap-x-2.5">
                      <div className="border border-lineColor shadow-lg mb-3 p-3 cursor-pointer rounded-[3px] w-full">
                        <Image src={mantra} width={0} height={0} alt="" />
                      </div>
                      <div className="border border-lineColor shadow-lg mb-3 p-3 cursor-pointer rounded-[3px] w-full">
                        <Image src={access} width={0} height={0} alt="" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="relative w-full justify-center flex gap-x-1.5 md:gap-x-3 border-t border-lineColor py-[10px] px-3">
                  <button
                    type="button"
                    className="redBtn"
                    onClick={() => setKycModal(false)}
                  >
                    cancel
                  </button>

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

export default DmtAKycModal;
