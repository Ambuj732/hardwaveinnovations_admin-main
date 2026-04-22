import SubmitButton from "@/components/Buttons/SubmitButton";
import ModalWrapper from "@/components/modal/ModalWrapper";
import { yupResolver } from "@hookform/resolvers/yup";
import React from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";
import FormNumber from "../../_DistComponents/forminputs/FormNumber";
import { DistributorContext } from "@/context/DistributorContext";
import { handleDistributorWalletToWalletTransfer } from "@/apis/distributorApis/DistributorWallet";
import { ToFixedTwo } from "@/lib/utils";

interface WithdrawalType {
  toggle: boolean;
  setToggle: React.Dispatch<React.SetStateAction<boolean>>;
  SelectedWalletTransfer: string;
  showAmount: { [key: string]: string };
}

interface WalletToWalletTransferSchemaType {
  amount: string;
}

const WalletToWalletTransferSchema = yup.object().shape({
  amount: yup
    .string()
    .trim()
    .required("Amount is required")
    .matches(/^[0-9]+$/, "Must be positive number"),
  //   description: yup.string().trim().required("Description is required"),
});

const WalletTransferModal = ({
  toggle,
  setToggle,
  SelectedWalletTransfer,
  showAmount,
}: WithdrawalType) => {
  const { setDistributorWalletChange } = DistributorContext();
  const {
    register,
    handleSubmit,
    reset,

    formState: { errors, isSubmitting },
  } = useForm<WalletToWalletTransferSchemaType>({
    mode: "all",
    resolver: yupResolver(WalletToWalletTransferSchema),
  });

  const onSubmit: SubmitHandler<WalletToWalletTransferSchemaType> = async (
    data
  ) => {
    if (!SelectedWalletTransfer) {
      toast.error("Please Select Wallet");
      return;
    }
    if (data.amount > showAmount[SelectedWalletTransfer]) {
      toast.error(
        `amount must be less than ${showAmount[SelectedWalletTransfer]}`
      );
      return;
    }
    const formData = new FormData();
    formData.append("from_wallet", SelectedWalletTransfer);
    formData.append("amount", data.amount);

    const response = await handleDistributorWalletToWalletTransfer(formData);

    if (response?.status === "success") {
      toast.success(response.message);
      setDistributorWalletChange(String(new Date()));
      setToggle(false);
      reset();
    } else {
      toast.error(response?.message);
      if (!response?.is_success) {
        setToggle(false);
        reset();
      }
    }
  };
  return (
    <ModalWrapper
      model={toggle}
      modeltitle="Move to main wallet"
      handleClose={() => {
        setToggle(false);
        reset();
      }}
    >
      <form className="p-3 lg:p-5 " onSubmit={handleSubmit(onSubmit)}>
        <div className="grid">
          <FormNumber
            inputLable="Amount"
            inputname="amount"
            register={register}
            mandatory={true}
            errors={errors}
          />
          <p className="mb-3 text-redColor capitalize text-font11 -mt-2">
            amount in this wallet is ₹
            {showAmount ? ToFixedTwo(showAmount[SelectedWalletTransfer]) : 0.0}
          </p>
        </div>
        <SubmitButton isSubmitting={isSubmitting} />
      </form>
    </ModalWrapper>
  );
};

export default WalletTransferModal;
