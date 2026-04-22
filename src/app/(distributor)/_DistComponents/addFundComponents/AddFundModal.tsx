"use client";
import SubmitButton from "@/components/Buttons/SubmitButton";
import ModalWrapper from "@/components/modal/ModalWrapper";
import { DistributorContext } from "@/context/DistributorContext";
import useDistributorGetDataByID from "@/hooks/DistributorHooks/useDistributorGetDataByID";
import { isObjectEmpty } from "@/lib/utils";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";
import BankDetailsCardView from "./BankDetailsCardView";
import DepositCategorySelector from "./DepositCategorySelector";
import ViewFundRequiestModel from "./ViewFundRequiest";
import FormInputSelect from "../forminputs/FormInputSelect";
import FormNumber from "../forminputs/FormNumber";
import FormTextarea from "../forminputs/FormTextarea";
import useDistributorGetDataForSelect from "@/hooks/DistributorHooks/useDistributorGetDataForSelect";
import FormInputText from "../forminputs/FormInputText";
import ImageUploaderHorizontal from "../forminputs/ImageUploaderHorizontal";
import {
  handleFundRequestServiceForm,
  handleFundRequestServiceFormUpdate,
} from "@/apis/distributorApis/AddFundRequest";
import { ModalButton } from "@/components/Buttons/ModalButton";

interface AddFundType {
  toggle: boolean;
  setToggle: (value: boolean) => void;
}

interface FormData {
  deposit_bank_id: number | string | null;
  deposit_amount: number | string | null;
  remark: string | null;
  transaction_id?: string | null;
  utr_number?: string | null;
  transaction_mode?: string | null;
}

export type DepositCategoryType =
  | "counter_deposit"
  | "cdm_deposit"
  | "online_transaction";

const AddFundSchema: Record<DepositCategoryType, yup.ObjectSchema<FormData>> = {
  counter_deposit: yup.object({
    deposit_bank_id: yup.string().required("Bank Name is required"),
    deposit_amount: yup.string().required("Amount is required"),
    remark: yup.string().required("Remark is required"),
    transaction_id: yup.string().required("Transaction Id is required"),
    utr_number: yup.string().notRequired(),
    transaction_mode: yup.string().notRequired(),
  }),
  cdm_deposit: yup.object({
    deposit_bank_id: yup.string().required("Bank Name is required"),
    deposit_amount: yup.string().required("Amount is required"),
    remark: yup.string().required("Remark is required"),
    transaction_id: yup.string().required("Transaction Id is required"),
    utr_number: yup.string().notRequired(),
    transaction_mode: yup.string().notRequired(),
  }),
  online_transaction: yup.object({
    deposit_bank_id: yup.string().required("Bank Name is required"),
    deposit_amount: yup.string().required("Amount is required"),
    remark: yup.string().required("Remark is required"),
    utr_number: yup
      .string()
      .required("UTR Number is required")
      .min(12, "Transaction Id Must be More than 11 digit")
      .max(16, "Transaction Id Must be Less than 13 digit"),
    transaction_id: yup.string().notRequired(),
    transaction_mode: yup.string().notRequired(),
  }),
};

const AddFundModal = ({ toggle, setToggle }: AddFundType) => {
  const router = useRouter();

  const {
    SelectedFundTransaction,
    setSelectedFundTransaction,
    setSelectedTab,
    setRefreshRetailerPage,
  } = DistributorContext();
  const [DepositCategory, setDepositCategory] =
    useState<DepositCategoryType>("counter_deposit");
  const [selectedMode, setSelectedMode] = useState("IMPS");
  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [viewFundRequiest, setViewFundRequiest] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    mode: "all",
    resolver: yupResolver(AddFundSchema[DepositCategory]),
  });

  const { deposit_bank_id } = watch();

  const handleRadioChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedMode(event.target.value);
  };

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    if (!profileImage && SelectedFundTransaction <= 0) {
      toast.error("Please Upload Payment Proof");
      return;
    }

    const formData = new FormData();
    formData.append("deposite_category", DepositCategory);
    formData.append("deposit_bank_id", data.deposit_bank_id as string);
    formData.append("deposit_amount", data.deposit_amount as string);
    formData.append("transaction_id", data.transaction_id as string);
    formData.append("remark", data.remark as string);

    if (DepositCategory === "online_transaction") {
      formData.append("utr_number", data.utr_number as string);
      formData.append("transaction_mode", selectedMode);
    }

    if (profileImage) {
      formData.append("payment_proof", profileImage);
    }

    // update
    if (SelectedFundTransaction > 0) {
      formData.append("fr_id", String(SelectedFundTransaction));
    }

    let response;

    if (SelectedFundTransaction <= 0) {
      response = await handleFundRequestServiceForm(formData);
    } else {
      response = await handleFundRequestServiceFormUpdate(formData);
    }
    // const response = await SelectedFundTransaction <= 0 ? handleFundRequestServiceForm(formData) : handleFundRequestServiceFormUpdate(formData);

    if (response?.status === "success") {
      toast.success(response.message);
      setRefreshRetailerPage(String(new Date()));
      setToggle(false);
      setSelectedFundTransaction(0);
      // reset();
      setViewFundRequiest(true);
    } else {
      toast.error(response?.message);
    }
  };

  // select: get data
  const { allData: DownlineData, Data: DepositBankData } =
    useDistributorGetDataForSelect({
      URL: "admin_hub/banks/bank-details/",
      refresh: DepositCategory,
      label: "bank_name",
      label2: "account_number",
      value: "bank_details_id",
      payload: {
        depostie_category: DepositCategory,
      },
    });

  const BankCardData:
    | {
        bank_name: string;
        account_number: string;
        account_type: string;
        branch_name: string;
        ifsc_code: string;
        bank_details_id: number;
        bank_id: number;
      }
    | undefined = DepositBankData?.find(
    (bank: { bank_details_id: number }) =>
      bank?.bank_details_id === deposit_bank_id
  );

  const handleFileChange = (file: File | null) => {
    setProfileImage(file);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { allData: FundRequestByIdData }: any = useDistributorGetDataByID({
    URL: "admin_hub/retailers/fund-request/",
    refresh: String(SelectedFundTransaction),
    payload: {
      fr_id: String(SelectedFundTransaction),
    },
  });

  const handelViewFRView = () => {
    setViewFundRequiest(false);
    setProfileImage(null);
    setSelectedTab("FundRequest");
    router.push("/distributor-wallet");
  };
  const handelViewFRClose = () => {
    setViewFundRequiest(false);
    setProfileImage(null);
    reset();
  };

  useEffect(() => {
    if (
      SelectedFundTransaction > 0 &&
      FundRequestByIdData &&
      FundRequestByIdData.length > 0
    ) {
      for (const depo in FundRequestByIdData[0]?.deposite_category) {
        if (FundRequestByIdData[0]?.deposite_category[depo]) {
          setDepositCategory(depo as DepositCategoryType);
        }
      }
      setValue("deposit_bank_id", FundRequestByIdData[0]?.bank_detail?.bd_id);
      setValue("deposit_amount", FundRequestByIdData[0]?.deposite_amount);
      setValue("transaction_id", FundRequestByIdData[0]?.transaction_id);
      setValue("remark", FundRequestByIdData[0]?.remark);
    }
  }, [FundRequestByIdData]);

  return (
    <>
      {viewFundRequiest && (
        <ViewFundRequiestModel
          viewModel={viewFundRequiest}
          handelViewFRView={handelViewFRView}
          handelViewFRClose={handelViewFRClose}
        />
      )}
      <ModalWrapper
        model={toggle}
        modeltitle="quick Fund Request"
        handleClose={() => {
          setToggle(false);
          setProfileImage(null);
          reset();
        }}
        className="max-w-[700px]"
      >
        <form className="p-3 lg:p-5 " onSubmit={handleSubmit(onSubmit)}>
          <div className="grid">
            <DepositCategorySelector
              DepositCategory={DepositCategory}
              setDepositCategory={setDepositCategory}
              reset={reset}
            />

            <FormInputSelect
              name="deposit_bank_id"
              selectLabel="Deposit Bank"
              options={DownlineData}
              placeholder=""
              setSelectSearchValue={() => {}}
              errors={errors}
              control={control}
              mandatory={true}
            />

            {!isObjectEmpty(BankCardData) && (
              <BankDetailsCardView Data={BankCardData} />
            )}

            <FormNumber
              inputLable="Deposit Amount"
              inputname="deposit_amount"
              register={register}
              mandatory={true}
              errors={errors}
            />

            {DepositCategory !== "online_transaction" && (
              <FormInputText
                inputLable="Transaction ID"
                inputname="transaction_id"
                register={register}
                mandatory={true}
                errors={errors}
              />
            )}

            {DepositCategory === "online_transaction" && (
              <>
                <FormInputText
                  inputLable="UTR Number"
                  inputname="utr_number"
                  register={register}
                  mandatory={true}
                  errors={errors}
                />

                <div className="mb-4">
                  <h1 className="text-sm mb-1">Transaction Mode</h1>
                  <div className="flex justify-start items-center gap-5">
                    <div
                      className={`flex justify-start items-center gap-3 p-1 rounded-md border ${
                        selectedMode === "IMPS"
                          ? "border-redColor"
                          : " border-grayBorder"
                      }`}
                    >
                      <input
                        type="radio"
                        name="transactionMode"
                        value="IMPS"
                        checked={selectedMode === "IMPS"}
                        onChange={handleRadioChange}
                      />
                      <p>IMPS</p>
                    </div>

                    <div
                      className={`flex justify-start items-center gap-3 p-1 rounded-md border ${
                        selectedMode === "RTGS"
                          ? "border-redColor"
                          : " border-grayBorder"
                      }`}
                    >
                      <input
                        type="radio"
                        name="transactionMode"
                        value="RTGS"
                        checked={selectedMode === "RTGS"}
                        onChange={handleRadioChange}
                      />
                      <p>RTGS</p>
                    </div>

                    <div
                      className={`flex justify-start items-center gap-3 p-1 rounded-md border ${
                        selectedMode === "NEFT"
                          ? "border-redColor"
                          : " border-grayBorder"
                      }`}
                    >
                      <input
                        type="radio"
                        name="transactionMode"
                        value="NEFT"
                        checked={selectedMode === "NEFT"}
                        onChange={handleRadioChange}
                      />
                      <p>NEFT</p>
                    </div>
                  </div>
                </div>
              </>
            )}

            <div className="mb-4">
              <ImageUploaderHorizontal
                class1="button-dist"
                file={profileImage}
                label="Payment Proof"
                onFileChange={(file: File | null) => handleFileChange(file)}
                handleRemoveImage={() => {
                  setProfileImage(null);
                }}
                mandatory={true}
                className=""
              />
            </div>

            <FormTextarea
              textAreaLable="Remark"
              textAreaname="remark"
              register={register}
              errors={errors}
              mandatory={true}
            />
          </div>
          <div className=" flex justify-start items-center gap-5 ">
            <ModalButton
              isSubmitting={isSubmitting}
              handleClose={() => {
                reset();
                setProfileImage(null);
              }}
              closeButtonText="clear"
            />
            {/* <button
              className=" redBtn min-w-[100px]"
              type="button"
              onClick={() => {
                reset();
                setProfileImage(null);
              }}
              disabled={isSubmitting}
            >
              CLEAR
            </button>
            <SubmitButton isSubmitting={isSubmitting} /> */}
          </div>
        </form>
      </ModalWrapper>
    </>
  );
};

export default AddFundModal;
