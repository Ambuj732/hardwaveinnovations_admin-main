"use client";
import { handleManuallyCrDr } from "@/apis/adminApis/users/ManuallyCrDrApis";
import InputTable from "@/component/FormField/InputTable";
import SelectInput from "@/component/FormField/SelectInput";
import TextArea from "@/component/FormField/TextArea";
import useAdminGetData from "@/hooks/AdminHooks/useAdminGetData";
import loader from "@/img/btnLoader.gif";
import { yupResolver } from "@hookform/resolvers/yup";
import Image from "next/image";
import React, { useMemo, useState } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";
import FormAdminSelectStateValue from "../_AdminComponent/admin_forminputs/FormAdminSelectStateValue";
import AdminStaticValueShow from "../_AdminComponent/AdminStaticValueShow";
import FormInputSelect from "../_AdminComponent/admin_forminputs/FormInputSelect";
import FormInputText from "../_AdminComponent/admin_forminputs/FormInputText";
import FormTextarea from "../_AdminComponent/admin_forminputs/FormTextarea";
import { ModalButton } from "@/components/Buttons/ModalButton";

const manualCrDrSchema = (fromDashboard: boolean) =>
  yup.object().shape({
    user_id: fromDashboard
      ? yup.string().required("User Id is required")
      : yup.string().notRequired(),
    charge_type: yup.string().required("Charge Type is required"),
    wallet: yup.string().required("Wallet is required"),
    amount: yup
      .string()
      .required("Amount is required")
      .trim()
      .matches(/^\d+(\.\d{2})?$/, {
        message: "Amount must be a number",
      }),
    description: yup.string().optional(),
  });

type Inputs = yup.InferType<ReturnType<typeof manualCrDrSchema>>;

const ChargeTypeOption = [
  { value: "CR", label: "Credit (Cr)" },
  { value: "DR", label: "Debit (Dr)" },
];

const WalletRetailerOption = [
  { value: "main_wallet", label: "main wallet" },
  { value: "commission_wallet", label: "commission wallet" },
  { value: "cashin_wallet", label: "cashin wallet" },
  { value: "pg_wallet", label: "pg wallet" },
];
const WalletDistributorOption = [
  { value: "main_wallet", label: "main wallet" },
  { value: "commission_wallet", label: "commission wallet" },
];
interface Props {
  bannerModel: boolean;
  setBannerModel: React.Dispatch<React.SetStateAction<boolean>>;
  item?: {
    user: {
      id: string;
      name: string;
      unique_id: string;
      user_category: string;
    };
  };
  fromDashboard?: boolean;
}
const CreditDebitModal = ({
  setBannerModel,
  bannerModel,
  item,
  fromDashboard = false,
}: Props) => {
  const [selectedValue, setSelectedValue] = useState<{
    value: string;
    label: string;
  } | null>(null);

  const { allData: Partnerdata, setSearch } = useAdminGetData({
    URL: "admin_hub/users/user/",
  });

  const partnerOption = Partnerdata?.map(
    (item: { user: { id: string; name: string; unique_id: string } }) => ({
      value: item?.user?.id,
      label: `${item?.user?.name} (${item?.user?.unique_id})`,
    })
  );

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(
      manualCrDrSchema(fromDashboard) as unknown as yup.ObjectSchema<Inputs>
    ),
  });

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const formData = new FormData();

    formData.append("user_id", `${data.user_id || item?.user?.id}`);

    formData.append("amount", data.amount);
    formData.append("option", data.charge_type);
    formData.append("wallet", data.wallet);
    formData.append("description", data.description || "");

    const response = await handleManuallyCrDr(formData);

    if (response?.status === "success") {
      toast.success(response?.message || response?.detail);
      reset();
      setBannerModel(false);
    } else {
      toast.error(response?.message || response?.detail);
    }
  };

  return (
    <>
      {bannerModel && (
        <div className=" overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative  w-full max-w-[400px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md">
              <div className="px-3 py-3 w-full bg-grayColor rounded-t-md border-b border-lineColor ">
                <h5 className="text-textColor text-font16 font-semibold uppercase">
                  Manual Credit/Debit
                </h5>
              </div>
              <div className="p-3  w-full">
                <form onSubmit={handleSubmit(onSubmit)}>
                  {fromDashboard ? (
                    <FormAdminSelectStateValue
                      options={partnerOption}
                      name="user_id"
                      selectLabel="User"
                      setSelectSearchValue={setSearch}
                      control={control}
                      errors={errors}
                      mandatory={true}
                      selectedValue={selectedValue}
                      onChange={(value) => {
                        setSelectedValue(value);
                      }}
                    />
                  ) : (
                    <AdminStaticValueShow
                      label="user"
                      value={item?.user?.name}
                    />
                  )}
                  <FormInputSelect
                    options={
                      item?.user?.user_category === "RETAILER"
                        ? WalletRetailerOption
                        : WalletDistributorOption
                    }
                    name="wallet"
                    selectLabel="Wallet"
                    setSelectSearchValue={() => {}}
                    control={control}
                    errors={errors}
                    mandatory={true}
                  />
                  <FormInputSelect
                    options={ChargeTypeOption}
                    name="charge_type"
                    selectLabel="Charge Type"
                    setSelectSearchValue={() => {}}
                    control={control}
                    errors={errors}
                    mandatory={true}
                  />
                  <FormInputText
                    inputLable="Amount"
                    inputname="amount"
                    inputplaceholder="Amount"
                    register={register}
                    errors={errors}
                    mandatory={true}
                  />
                  <FormTextarea
                    textAreaLable="Description"
                    textAreaname="description"
                    textAreaplaceholder="Description"
                    register={register}
                    errors={errors}
                    mandatory={false}
                  />
                  <div className="flex gap-2">
                    <ModalButton
                      handleClose={() => {
                        setBannerModel(false);
                      }}
                      isSubmitting={isSubmitting}
                    />
                  </div>
                  {/* <div className="relative w-full  justify-center flex gap-x-3">
                    <button
                      type="button"
                      className="redBtn"
                      onClick={() => setBannerModel(false)}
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
                  </div> */}
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CreditDebitModal;
