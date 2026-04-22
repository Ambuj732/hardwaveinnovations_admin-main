"use client";
import {
  handleAdminFundRequestServiceForm,
  handleAdminFundRequestServiceFormUpdate,
} from "@/apis/adminApis/AdminWallet";
import ImageUploaderHorizontal from "@/app/(distributor)/_DistComponents/forminputs/ImageUploaderHorizontal";
import InputRadio from "@/component/FormField/InputRadio";
import { AdminContext } from "@/context/AdminContext";
import useAdminGetData from "@/hooks/AdminHooks/useAdminGetData";
import useGetDataByID from "@/hooks/RetailerHooks/useGetDataByID";
import loader from "@/img/btnLoader.gif";
import { isObjectEmpty } from "@/lib/utils";
import { yupResolver } from "@hookform/resolvers/yup";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { AiOutlineCloseCircle } from "react-icons/ai";
import * as yup from "yup";
import BankDetailsCardView from "../_AdminComponent/addFundComponents/BankDetailsCardView";
import ViewFundRequiestModel from "../_AdminComponent/addFundComponents/ViewFundRequiest";
import FormAdminSelectStateValue from "../_AdminComponent/admin_forminputs/FormAdminSelectStateValue";
import InputTable from "../_AdminComponent/admin_forminputs/InputTable";
import TextArea from "../_AdminComponent/admin_forminputs/TextArea";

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
const FundModal = ({ toggle, setToggle }: AddFundType) => {
  const [selectedTab, setSelectedTab] = useState("counter_deposit");
  const router = useRouter();

  // const { spId } = GetSpIdLocal();

  const {
    SelectedFundTransaction,
    setSelectedFundTransaction,
    setAdminWalletChange,
  } = AdminContext();

  const [DepositCategory, setDepositCategory] =
    useState<DepositCategoryType>("counter_deposit");
  const [selectedMode, setSelectedMode] = useState("IMPS");
  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [viewFundRequiest, setViewFundRequiest] = useState(false);
  const [selectedValue, setSelectedValue] = useState<{
    value: string;
    label: string;
  } | null>(null);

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

    // const DepositCatObj = {
    //   counter_deposit: DepositCategory === "counter_deposit",
    //   cdm_deposit: DepositCategory === "cdm_deposit",
    //   online_transaction: DepositCategory === "online_transaction",
    // };

    const formData = new FormData();
    // formData.append("deposite_category", DepositCategory);
    // formData.append("deposite_category", JSON.stringify(DepositCatObj));
    formData.append("deposite_category", DepositCategory);
    formData.append("deposit_bank_id", data.deposit_bank_id as string);
    formData.append("deposit_amount", data.deposit_amount as string);
    formData.append("transaction_id", data.transaction_id as string);
    formData.append("remark", data.remark as string);
    // formData.append("sp_id", spId?.toString());

    if (DepositCategory === "online_transaction") {
      formData.append("utr_number", data.utr_number as string);
      formData.append("transaction_mode", selectedMode);
    }

    if (profileImage) {
      formData.append("payment_proof", profileImage);
    }

    // update
    if (SelectedFundTransaction > 0) {
      formData.append("fr_id", SelectedFundTransaction?.toString());
    }

    let response;

    if (SelectedFundTransaction <= 0) {
      response = await handleAdminFundRequestServiceForm(formData);
    } else {
      response = await handleAdminFundRequestServiceFormUpdate(formData);
    }
    // const response = await SelectedFundTransaction <= 0 ? handleFundRequestServiceForm(formData) : handleFundRequestServiceFormUpdate(formData);

    if (response?.status === "success") {
      setAdminWalletChange(new Date()?.toString());
      toast.success(response.message);
      setToggle(false);
      setSelectedFundTransaction(0);
      // reset();
      setViewFundRequiest(true);
    } else {
      toast.error(response?.message);
    }
  };

  // // select: get data
  // const { allData: DownlineData, Data: DepositBankData } = useGetDataForSelect({
  //   URL: "control_panel/admin/banks/bank-details/",
  //   refresh: DepositCategory,
  //   label: "bank_name",
  //   label2: "account_number",
  //   value: "bank_details_id",
  //   payload: {
  //     depostie_category: DepositCategory,
  //   },
  // });

  const { allData: bankdata, setSearch } = useAdminGetData({
    URL: "control_panel/admin/banks/bank-details/",
  });

  const bankOption = bankdata?.map(
    (item: {
      bank_name: string;
      bank_details_id: string;
      account_number: string;
    }) => ({
      label: item.bank_name + " - " + `(${item.account_number})`,
      value: item.bank_details_id,
    })
  );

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
    | undefined = bankdata?.find(
    (bank: { bank_details_id: number }) =>
      bank?.bank_details_id === deposit_bank_id
  );

  const handleFileChange = (file: File | null) => {
    setProfileImage(file);
  };

  // to get data by id
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { allData: FundRequestByIdData }: any = useGetDataByID({
    URL: "control_panel/admin/fund-request/",
    refresh: SelectedFundTransaction?.toString(),
    payload: {
      fr_id: SelectedFundTransaction,
    },
  });

  const handelViewFRView = () => {
    setViewFundRequiest(false);
    setProfileImage(null);
    router.push("/retailer-wallet");
  };
  const handelViewFRClose = () => {
    setViewFundRequiest(false);
    setProfileImage(null);
    reset();
  };

  // during update, this effect will append a data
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
      {toggle && (
        <div className=" overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative  w-full max-w-[520px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md">
              <div className="flex items-center justify-between px-3 py-[10px] w-full bg-grayColor rounded-t-md border-b border-lineColor">
                <p className="text-textColor text-font16 font-semibold uppercase">
                  quick Fund Request
                </p>
                <AiOutlineCloseCircle
                  className="text-redColor size-5 cursor-pointer"
                  onClick={() => setToggle(false)}
                />
              </div>
              <div className="p-3 md:p-5 w-full">
                <div className="w-full mb-2">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-x-2">
                    <InputRadio
                      label="Counter Deposit"
                      name="depositMethod"
                      value="counter_deposit"
                      checked={selectedTab === "counter_deposit"}
                      onChange={(e) => setSelectedTab(e.target.value)}
                    />
                    <InputRadio
                      label="CDM Deposit"
                      name="depositMethod"
                      value="cdm_deposit"
                      checked={selectedTab === "cdm_deposit"}
                      onChange={(e) => setSelectedTab(e.target.value)}
                    />
                    <InputRadio
                      label="Online Transfer"
                      name="depositMethod"
                      value="online_transaction"
                      checked={selectedTab === "online_transaction"}
                      onChange={(e) => setSelectedTab(e.target.value)}
                    />
                  </div>
                </div>
                <form onSubmit={handleSubmit(onSubmit)}>
                  {/* <SelectInput
                    option={bankOption}
                    label="Deposit Bank"
                    InputName="deposit_bank_id"
                    placeholder="Select Deposit Bank"
                    // setSelectSearchValue={setSearch}
                    touched={true}
                    // setValue={setValue}
                    control={control}
                    errors={errors}
                    mandatory
                  /> */}
                  <FormAdminSelectStateValue
                    name="deposit_bank_id"
                    selectLabel="Deposit Bank"
                    options={bankOption}
                    placeholder=""
                    setSelectSearchValue={setSearch}
                    errors={errors}
                    control={control}
                    mandatory={true}
                    selectedValue={selectedValue}
                    onChange={(selected) => {
                      setSelectedValue(selected);
                    }}
                  />
                  {!isObjectEmpty(BankCardData) && (
                    <BankDetailsCardView Data={BankCardData} />
                  )}
                  <InputTable
                    type="number"
                    label="Deposit Amount"
                    placeholder="Enter Deposit Amount"
                    InputName="deposit_amount"
                    register={register}
                    errors={errors}
                    mandatory={true}
                    touched={true}
                  />
                  {selectedTab !== "online_transaction" && (
                    <InputTable
                      type="text"
                      label="Transaction ID"
                      placeholder="Enter Transaction ID"
                      InputName="transaction_id"
                      errors={errors}
                      touched={true}
                      register={register}
                      mandatory
                    />
                  )}
                  {selectedTab === "online_transaction" && (
                    <>
                      <InputTable
                        type="text"
                        label="UTR Number"
                        placeholder="Enter UTR Number"
                        InputName="utr_number"
                        register={register}
                        mandatory={true}
                        errors={errors}
                        touched={true}
                      />

                      <div className="mb-4">
                        <h1 className="text-sm mb-1">Transaction Mode</h1>
                        <div className="flex justify-start items-center gap-5">
                          <div
                            className={`flex justify-start items-center gap-3 p-1 rounded-md ${
                              selectedMode === "IMPS" ? "border-redColor" : ""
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
                            className={`flex justify-start items-center gap-3 p-1 rounded-md ${
                              selectedMode === "RTGS" ? "border-redColor" : ""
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
                            className={`flex justify-start items-center gap-3 p-1 rounded-md ${
                              selectedMode === "NEFT" ? "border-redColor" : ""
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
                  <div className="w-full mb-4">
                    <ImageUploaderHorizontal
                      class1="button-dist"
                      file={profileImage}
                      label="Payment Proof"
                      onFileChange={(file: File | null) =>
                        handleFileChange(file)
                      }
                      handleRemoveImage={() => {
                        setProfileImage(null);
                      }}
                      mandatory={true}
                      className=""
                    />
                  </div>
                  <TextArea
                    label="remark"
                    rows={3}
                    InputName="remark"
                    placeholder="Enter Remark"
                    errors={errors}
                    touched={true}
                    register={register}
                  />
                  <div className="relative w-full justify-center flex gap-x-3">
                    <button
                      type="button"
                      className="redBtn"
                      onClick={() => {
                        reset();
                        setProfileImage(null);
                      }}
                      disabled={isSubmitting}
                    >
                      clear
                    </button>
                    <button type="submit" className="redBtn">
                      <div className="flex justify-center items-center">
                        {isSubmitting ? (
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

export default FundModal;
