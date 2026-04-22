"use client";
import { handleBalanceRequestModal } from "@/apis/distributorApis/BalanceRequestApis";
import { ModalButton } from "@/components/Buttons/ModalButton";
import ModalWrapper from "@/components/modal/ModalWrapper";
import { DistributorContext } from "@/context/DistributorContext";
import Image from "next/image";
import React from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import ApprovedImage from "@/img/approvedImage.svg";

const BalanceApproved = ({
  modal,
  setModal,
  selectedData,
}: {
  modal: boolean;
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
  selectedData: Record<string, string>;
}) => {
  const [isSettleWithCash, setIsSettleWithCash] = React.useState(false);
  const { setDistributorWalletChange } = DistributorContext();
  const {
    formState: { isSubmitting },
    handleSubmit,
  } = useForm();

  const onSubmit: SubmitHandler<FieldValues> = async () => {
    const formData = new FormData();
    formData.append("is_settle_with_cash", isSettleWithCash ? "True" : "False");
    formData.append("action", "approved");
    formData.append("transaction_id", selectedData?.bt_id);
    const response = await handleBalanceRequestModal(formData);
    if (response?.status === "success") {
      toast.success(response.message);
      setDistributorWalletChange(String(new Date()));
      setIsSettleWithCash(false);
      setModal(false);
    } else {
      toast.error(response?.message);
    }
  };

  return (
    <>
      <ModalWrapper model={modal} modeltitle="Balance Approved">
        <form onSubmit={handleSubmit(onSubmit)} className="p-4">
          <div className="flex items-center justify-center ">
            <div className="">
              <Image
                src={ApprovedImage}
                alt="ApprovedImage"
                width={300}
                height={300}
                unoptimized
              />
              <p className="text-center text-font16 font-semibold mt-2">
                BALANCE APPROVED
              </p>
              <div className="flex items-center justify-center gap-2 py-2">
                <input
                  type="checkbox"
                  checked={isSettleWithCash}
                  onChange={(e) => setIsSettleWithCash(e.target.checked)}
                  className="accent-redColor !border !border-grayBorder !outline-none checked:shadow-md"
                />
                <label>Settle with cash</label>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <ModalButton
              handleClose={() => {
                setIsSettleWithCash(false);
                setModal(false);
              }}
              isSubmitting={isSubmitting}
            />
          </div>
        </form>
      </ModalWrapper>
    </>
  );
};

export default BalanceApproved;
