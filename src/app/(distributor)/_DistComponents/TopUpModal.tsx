"use client";
import { yupResolver } from "@hookform/resolvers/yup";
import React, { useState } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import * as yup from "yup";
import toast from "react-hot-toast";
import ModalWrapper from "@/components/modal/ModalWrapper";
import { DistributorContext } from "@/context/DistributorContext";
import FormTextarea from "./forminputs/FormTextarea";
import FormInputSelect from "./forminputs/FormInputSelect";
import FormNumber from "./forminputs/FormNumber";
import { ModalButton } from "@/components/Buttons/ModalButton";
import { handelTopupModel } from "@/apis/distributorApis/DistributorWallet";
import useDistributorGetData from "@/hooks/DistributorHooks/useDistributorGetData";

interface otherChargeProps {
  user: string;
  deposit_amount: string;
  description?: yup.Maybe<string | undefined>;
}

const otherChargeSchema: yup.ObjectSchema<otherChargeProps> = yup
  .object()
  .shape({
    user: yup.string().required("User is required"),
    deposit_amount: yup
      .string()
      .required("Amount is required")
      .matches(/^[0-9]+$/, "Must be only digits"),
    description: yup
      .string()
      .when({
        is: (value: string) => !!value,
        then: (schema) => schema.required("Description is required"),
        otherwise: (schema) => schema.notRequired(),
      })
      .nullable()
      .notRequired(),
  });

const TopUpModal = ({
  topUpModal,
  setTopUpModal,
}: {
  topUpModal: boolean;
  setTopUpModal: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const { setDistributorWalletChange } = DistributorContext();
  const [selfConfirm, setSelfConfirm] = useState<boolean>(false);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<otherChargeProps>({
    mode: "all",
    resolver: yupResolver(otherChargeSchema),
  });

  const { allData: userOption, setSearch } = useDistributorGetData({
    URL: "admin_hub/users/user/",
  });

  const userOptions = userOption?.map(
    (item: { user: { id: string; name: string; unique_id: string } }) => ({
      value: item?.user?.id,
      label: item?.user.name + " " + `(${item?.user.unique_id})`,
    })
  );
  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const formData = new FormData();
    formData.append("user_id", data.user);
    formData.append("amount", data.deposit_amount);
    formData.append("tt_trn_desc", data.description);
    formData.append("is_settle_with_cash", selfConfirm ? "True" : "False");

    const response = await handelTopupModel(formData);

    if (response?.status === "success") {
      toast.success(response.message);
      setTopUpModal(false);
      reset();
      setSelfConfirm(false);
      setDistributorWalletChange(new Date().toString());
    } else {
      toast.error(response.message);
    }
  };

  return (
    <>
      <ModalWrapper model={topUpModal} modeltitle="Top Up">
        <form onSubmit={handleSubmit(onSubmit)} className="p-4">
          <FormInputSelect
            selectLabel="User"
            options={userOptions}
            errors={errors}
            mandatory={true}
            control={control}
            name="user"
            setSelectSearchValue={setSearch}
          />
          <FormNumber
            inputLable="Amount"
            inputname="deposit_amount"
            register={register}
            mandatory={true}
            errors={errors}
          />
          <FormTextarea
            textAreaLable="Description"
            textAreaname="description"
            register={register}
            errors={errors}
          />
          <div className="flex justify-start gap-2 mt-2 items-center">
            <input
              type="checkbox"
              checked={selfConfirm}
              onChange={(e) => {
                setSelfConfirm(e.target.checked);
              }}
              className="accent-redColor !border !border-grayBorder !outline-none checked:shadow-md"
            />
            <p className="text-font13 capitalize">settle with cash </p>
          </div>

          <div className="flex justify-center gap-3 mt-4">
            <ModalButton
              handleClose={() => {
                setTopUpModal(false);
                setSelfConfirm(false);
                reset();
              }}
              isSubmitting={isSubmitting}
            />
          </div>
        </form>
      </ModalWrapper>
    </>
  );
};

export default TopUpModal;
