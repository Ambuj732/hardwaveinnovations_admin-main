import Image from "next/image";
import React from "react";
import ConfirmImg from "@/img/bbpsmenulogoblue.svg";
import ModalWrapper from "@/components/modal/ModalWrapper";

const ViewFundRequiestModel = ({
  viewModel,
  handelViewFRClose,
  handelViewFRView,
}: {
  viewModel: boolean;
  handelViewFRClose: () => void;
  handelViewFRView: () => void;
}) => {
  return (
    <>
      <ModalWrapper
        model={viewModel}
        modeltitle="fund request successfully sent"
        className="max-w-[600px]"
      >
        <div className="p-4">
          <div className="flex justify-center items-center">
            <Image
              src={ConfirmImg}
              width={200}
              height={200}
              alt="Confirmation"
              unoptimized
            />
          </div>
          <h1 className="mt-3 mb-2 font-medium text-center uppercase">
            Successful
          </h1>
          <div className="flex justify-center items-center">
            <p className="text-center text-gray-600 mb-2  max-w-lg capitalize ">
              your fund request has been sent successfully
            </p>
          </div>
          <div className="flex justify-center items-center gap-4">
            <button onClick={() => handelViewFRView()} className="btn-blue">
              view fund request
            </button>
            <button onClick={() => handelViewFRClose()} className="btn-blue">
              cancel
            </button>
          </div>
        </div>
      </ModalWrapper>
    </>
  );
};

export default ViewFundRequiestModel;
