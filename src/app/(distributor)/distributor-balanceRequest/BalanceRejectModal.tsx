import { ModalButton } from "@/components/Buttons/ModalButton";
import ModalWrapper from "@/components/modal/ModalWrapper";
import React from "react";
import FormTextarea from "../_DistComponents/forminputs/FormTextarea";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { handleBalanceRequestModal } from "@/apis/distributorApis/BalanceRequestApis";
import toast from "react-hot-toast";
import { DistributorContext } from "@/context/DistributorContext";

const rejectSchema = yup.object({
  reject_reason: yup.string().required("required"),
});

interface Props {
  modal: boolean;
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
  selectedData: Record<string, string>;
}

const BalanceRejectModal = ({ modal, setModal, selectedData }: Props) => {
  const { setDistributorWalletChange } = DistributorContext();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: yupResolver(rejectSchema),
  });

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const formData = new FormData();
    formData.append("bt_trn_desc", data?.reject_reason);
    formData.append("action", "rejected");
    formData.append("transaction_id", selectedData?.bt_id);

    const response = await handleBalanceRequestModal(formData);

    if (response?.status === "success") {
      toast.success(response.message);
      setDistributorWalletChange(String(new Date()));
      setModal(false);
      reset();
    } else {
      toast.error(response?.message);
    }
  };

  return (
    <>
      <ModalWrapper model={modal} modeltitle="Balance Request Rejected">
        <form onSubmit={handleSubmit(onSubmit)} className="p-4">
          <FormTextarea
            textAreaLable="Reason"
            textAreaname="reject_reason"
            register={register}
            errors={errors}
            mandatory
          />
          <div className="flex gap-2">
            <ModalButton
              handleClose={() => {
                reset();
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

export default BalanceRejectModal;
