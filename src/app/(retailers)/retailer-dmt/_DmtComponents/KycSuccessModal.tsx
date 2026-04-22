"use client";
import success from "@/img/successImg.png";
import Image from "next/image";
import React from "react";
interface Props {
  successModal: boolean;
  setSuccessModal: React.Dispatch<React.SetStateAction<boolean>>;
}
const KycSuccessModal = ({ successModal }: Props) => {
  return (
    <>
      {successModal && (
        <div className=" overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative  w-full max-w-[450px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md">
              <div className=" w-full mx-auto">
                <div className="border-b p-5 !pb-0 border-lineColor w-full">
                  <Image
                    src={success}
                    width={0}
                    height={0}
                    alt=""
                    className="w-full max-w-[250px] mx-auto"
                  />
                </div>
                <div className="p-3 md:p-5 w-full">
                  <h5 className="text-textColor text-font16 font-semibold uppercase text-center mb-2">
                    KYC Success
                  </h5>
                  <p className="text-textColor text-font14 leading-[23px] font-normal text-center mb-3">
                    Your KYC verification is complete and approved. You can now
                    access all features without any restrictions.
                  </p>
                  <button
                    type="button"
                    className="redBtn mx-auto flex justify-center items-center !w-auto"
                  >
                    Continue
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default KycSuccessModal;
