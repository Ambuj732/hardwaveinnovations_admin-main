"use client";
import {
  handleBankListAdd,
  handleBankListUpdate,
} from "@/apis/adminApis/managefunds/BankApis";
import FormAdminSelectStateValue from "@/app/(admin)/_AdminComponent/admin_forminputs/FormAdminSelectStateValue";
import InputTable from "@/app/(admin)/_AdminComponent/admin_forminputs/InputTable";
import SelectInput from "@/app/(admin)/_AdminComponent/admin_forminputs/SelectInput";
import Breadcrumb from "@/component/global/Breadcrumb";
import TableLayout from "@/component/global/TableLayout";
import { AdminContext } from "@/context/AdminContext";
import useAdminGetData from "@/hooks/AdminHooks/useAdminGetData";
import { yupResolver } from "@hookform/resolvers/yup";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { BsCash } from "react-icons/bs";
import { MdTouchApp } from "react-icons/md";
import { PiBankLight, PiSealCheckFill } from "react-icons/pi";
import * as yup from "yup";
interface BankoptoinType {
  bank_id: string;
  gb_id: string;
  bank_ifsc: string;
  bank_name: string;
  bank_global_ifsc: string;
}

// Types
interface BankData {
  bank_details_id: string;
  bank_id: string;
  account_number: string;
  account_type: string;
  ifsc_code: string;
  gb_id: string;
  // deposite_category: string;
  branch_name: string;
  counter_charges: {
    minimum_amount: string;
    maximum_amount: string;
    Charge: string;
    charge_type: string;
    hsn_sac: string;
    counter_deposit: boolean;
  };
  cdm_charges: {
    minimum_amount: string;
    maximum_amount: string;
    Charge: string;
    charge_type: string;
    hsn_sac: string;
  };
  online_charges: {
    minimum_amount: string;
    maximum_amount: string;
    Charge: string;
    charge_type: string;
    hsn_sac: string;
  };
  deposite_category: {
    counter_deposit: boolean;
    cdm_deposit: boolean;
    online_transaction: boolean;
  };
}

interface HsnData {
  hsnsac_id: string;
  hsnsac_code: string;
  tax_rate: string;
}

type SelectedMethodType = {
  counter_deposit: boolean;
  cdm_deposit: boolean;
  online_transaction: boolean;
};

interface ChargeDetails {
  minimum_amount: string;
  maximum_amount: string;
  Charge: string;
  charge_type: string;
  hsn_sac: string;
}

interface ChargesState {
  counter_deposit: ChargeDetails;
  cdm_deposit: ChargeDetails;
  online_transaction: ChargeDetails;
}

interface OptionType {
  value: string;
  label: string;
}

interface DepositOptionProps {
  name: string;
  isSelected: boolean;
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}

interface BaseFields {
  bank_id: string;
  ifsc_code: string;
  branch_name: string;
  account_type: string;
  account_number: string;
}

// Dynamic Fields per method
interface DynamicFields {
  [key: string]: string; // allow dynamic keys like counter_deposit_minimum_amount
}

// Combined Form Type
type Inputs = BaseFields & DynamicFields;

// Schema Definition
const baseSchema: yup.ObjectSchema<BaseFields> = yup.object().shape({
  bank_id: yup.string().required("Bank Name is required"),
  ifsc_code: yup.string().required("IFSC Code is required"),
  branch_name: yup.string().required("Branch Name is required"),
  account_type: yup.string().required("Account Type is required"),
  account_number: yup.string().required("Account Number is required"),
});

const createDynamicSchema = (
  selectedMethods: SelectedMethodType
): yup.ObjectSchema<Inputs> => {
  let dynamicSchema = baseSchema as yup.ObjectSchema<Inputs>; // cast base schema to full input schema

  Object.keys(selectedMethods).forEach((method) => {
    if (selectedMethods[method as keyof SelectedMethodType]) {
      dynamicSchema = dynamicSchema.shape({
        [`${method}_minimum_amount`]: yup
          .string()
          .required(`${method.replace("_", " ")} Minimum Amount is required`)
          .matches(/^[0-9]*$/, "Invalid Minimum Amount"),
        [`${method}_maximum_amount`]: yup
          .string()
          .required(`${method.replace("_", " ")} Maximum Amount is required`)
          .test(
            "minValue",
            "Minimum value must be 1",
            (value) => value !== undefined && Number(value) >= 1
          )
          .matches(/^(0|[1-9]\d*)(\.\d{1,2})?$/, "Invalid Maximum Amount"),
        [`${method}_Charge`]: yup
          .string()
          .required(`${method.replace("_", " ")} Charge is required`)
          .matches(/^(0|[1-9]\d*)(\.\d{1,2})?$/, "Invalid Charge")
          .test(
            "minValue",
            "Minimum value must be 0.1",
            (value) => value !== undefined && Number(value) >= 0.1
          ),
        [`${method}_charge_type`]: yup
          .string()
          .required(`${method.replace("_", " ")} Charge Type is required`),
        [`${method}_hsn_sac`]: yup
          .string()
          .required(`${method.replace("_", " ")} HSN SAC Code is required`),
      });
    }
  });

  return dynamicSchema;
};

// Options
const ChargeRateTypeOption: OptionType[] = [
  { value: "is_flat", label: "Fixed" },
  { value: "is_percent", label: "Percentage" },
];

const AccountTypeOption: OptionType[] = [
  { value: "CURRENT", label: "CURRENT" },
  { value: "SAVINGS", label: "SAVINGS" },
  { value: "CC", label: "CC" },
];

const DepositOption = ({
  icon,
  label,
  isSelected,
  onClick,
}: DepositOptionProps) => {
  return (
    <>
      <div
        className={`border  p-2 w-full max-w-[95px] cursor-pointer rounded-[3px] relative ${
          isSelected ? "border-redColor shadow-lg" : "border-lineColor"
        }`}
        onClick={onClick}
      >
        {isSelected && (
          <div className="absolute top-1 start-1">
            <PiSealCheckFill className="text-greenColor size-[14px]" />
          </div>
        )}
        <div className="flex items-center justify-center">{icon}</div>
        <p className="text-textColor/70 text-font14 leading-[23px] font-normal text-center w-full  mt-1">
          {label.split(" ").map((line, index) => (
            <React.Fragment key={index}>
              {line}
              <br />
            </React.Fragment>
          ))}
        </p>
      </div>
    </>
  );
};

const Page = () => {
  const router = useRouter();
  const params = useParams();
  const { setAdminWalletChange } = AdminContext();
  const [selectedValue, setSelectedValue] = useState<{
    value: string;
    label: string;
  } | null>(null);
  // const [selectSearchValue, setSelectSearchValue] = useState("");
  const [SelectedMethod, setSelectedMethod] = useState<SelectedMethodType>({
    counter_deposit: false,
    cdm_deposit: false,
    online_transaction: false,
  });

  const [charges, setCharges] = useState<ChargesState>({
    counter_deposit: {
      minimum_amount: "",
      maximum_amount: "",
      Charge: "",
      charge_type: "",
      hsn_sac: "",
    },
    cdm_deposit: {
      minimum_amount: "",
      maximum_amount: "",
      Charge: "",
      charge_type: "",
      hsn_sac: "",
    },
    online_transaction: {
      minimum_amount: "",
      maximum_amount: "",
      Charge: "",
      charge_type: "",
      hsn_sac: "",
    },
  });

  // Fetch Data Hooks
  const { allData: hsndata } = useAdminGetData({
    URL: "control_panel/hsnsac/",
    payload: {
      page_size: 10,
      page_number: 1,
      // search: selectSearchValue.trim(),
    },
  });

  const hsnoption = hsndata?.map((item: HsnData) => ({
    value: item.hsnsac_id,
    label: `${item.hsnsac_code} (${item.tax_rate}%)`,
  }));

  const { allData: bankData }: { allData: BankData[] } = useAdminGetData({
    URL: "admin_hub/banks/bank-details/",
    payload: {
      bank_details_id: params.addBank as string,
    },
  });

  // Fetch Banks
  const {
    allData: bankdataOption,
    setSearch,
  }: {
    allData: BankoptoinType[];
    setSearch: React.Dispatch<React.SetStateAction<string>>;
  } = useAdminGetData({
    URL: "admin_hub/master/global-bank/",
    payload: {
      fundReq: "true",
    },
    refresh: SelectedMethod as unknown as string,
  });

  const bankNameOption = bankdataOption?.map((item) => ({
    value: item.gb_id,
    label: item.bank_name,
  }));

  const bankAddSchema = createDynamicSchema(SelectedMethod);
  // type InputType = yup.InferType<typeof bankAddSchema>;

  const {
    register,
    handleSubmit,
    setValue,
    control,
    watch,
    formState: { errors, isSubmitting },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } = useForm<any>({
    mode: "all",
    resolver: yupResolver(bankAddSchema),
  });

  // Watch Fields
  const counterDepositMin = watch("counter_deposit_minimum_amount");
  const counterDepositMax = watch("counter_deposit_maximum_amount");
  const counterDepositCharge = watch("counter_deposit_Charge");
  const counterDepositChargeType = watch("counter_deposit_charge_type");
  const counterDepositHsnSac = watch("counter_deposit_hsn_sac");

  const cdmDepositMin = watch("cdm_deposit_minimum_amount");
  const cdmDepositMax = watch("cdm_deposit_maximum_amount");
  const cdmDepositCharge = watch("cdm_deposit_Charge");
  const cdmDepositChargeType = watch("cdm_deposit_charge_type");
  const cdmDepositHsnSac = watch("cdm_deposit_hsn_sac");

  const online_transaction_charge_type = watch(
    "online_transaction_charge_type"
  );
  const online_transaction_minimum_amount = watch(
    "online_transaction_minimum_amount"
  );
  const online_transaction_maximum_amount = watch(
    "online_transaction_maximum_amount"
  );
  const online_transaction_Charge = watch("online_transaction_Charge");
  const online_transaction_hsn_sac = watch("online_transaction_hsn_sac");

  const bank_id = watch("bank_id");

  const toggleMethod = (method: keyof SelectedMethodType) => {
    setSelectedMethod((prev) => ({
      ...prev,
      [method]: !prev[method],
    }));
  };

  const handleSubmission: SubmitHandler<Inputs> = async (data) => {
    const formData = new FormData();
    formData.append("bank_id", data.bank_id);
    formData.append("ifsc_code", data.ifsc_code);
    formData.append("branch_name", data.branch_name);
    formData.append("account_type", data.account_type);
    formData.append("account_number", data.account_number);
    formData.append("deposite_category", JSON.stringify(SelectedMethod));

    formData.append("cdm_charges", JSON.stringify(charges.cdm_deposit));
    formData.append("counter_charges", JSON.stringify(charges.counter_deposit));
    formData.append(
      "online_charges",
      JSON.stringify(charges.online_transaction)
    );

    if (Number(params.addBank) > 0) {
      formData.append("bank_details_id", params.addBank as string);
    }

    const response =
      Number(params.addBank) > 0
        ? await handleBankListUpdate(formData)
        : await handleBankListAdd(formData);

    if (response?.status === "success") {
      toast.success(response.message);
      setAdminWalletChange(new Date().toString());
      setSelectedMethod({
        counter_deposit: false,
        cdm_deposit: false,
        online_transaction: false,
      });
      setCharges({
        counter_deposit: {
          minimum_amount: "",
          maximum_amount: "",
          Charge: "",
          charge_type: "",
          hsn_sac: "",
        },
        cdm_deposit: {
          minimum_amount: "",
          maximum_amount: "",
          Charge: "",
          charge_type: "",
          hsn_sac: "",
        },
        online_transaction: {
          minimum_amount: "",
          maximum_amount: "",
          Charge: "",
          charge_type: "",
          hsn_sac: "",
        },
      });
      router.push("/admin-managefunds/bank_list");
    } else {
      toast.error(response?.message || "Something went wrong!");
    }
  };

  // Update charges state dynamically
  useEffect(() => {
    setCharges((prev) => ({
      counter_deposit: SelectedMethod.counter_deposit
        ? {
            minimum_amount: counterDepositMin ?? "",
            maximum_amount: counterDepositMax ?? "",
            Charge: counterDepositCharge ?? "",
            charge_type: counterDepositChargeType ?? "",
            hsn_sac: counterDepositHsnSac ?? "",
          }
        : prev.counter_deposit,
      cdm_deposit: SelectedMethod.cdm_deposit
        ? {
            minimum_amount: cdmDepositMin ?? "",
            maximum_amount: cdmDepositMax ?? "",
            Charge: cdmDepositCharge ?? "",
            charge_type: cdmDepositChargeType ?? "",
            hsn_sac: cdmDepositHsnSac ?? "",
          }
        : prev.cdm_deposit,
      online_transaction: SelectedMethod.online_transaction
        ? {
            minimum_amount: online_transaction_minimum_amount ?? "",
            maximum_amount: online_transaction_maximum_amount ?? "",
            Charge: online_transaction_Charge ?? "",
            charge_type: online_transaction_charge_type ?? "",
            hsn_sac: online_transaction_hsn_sac ?? "",
          }
        : prev.online_transaction,
    }));
  }, [
    counterDepositMin,
    counterDepositMax,
    counterDepositCharge,
    counterDepositChargeType,
    counterDepositHsnSac,
    cdmDepositMin,
    cdmDepositMax,
    cdmDepositCharge,
    cdmDepositChargeType,
    cdmDepositHsnSac,
    online_transaction_minimum_amount,
    online_transaction_maximum_amount,
    online_transaction_Charge,
    online_transaction_charge_type,
    online_transaction_hsn_sac,
    SelectedMethod,
  ]);

  // Set IFSC code when bank changes
  useEffect(() => {
    const ifscCodeAsBank = bankdataOption.find(
      (item) => Number(item.gb_id) === Number(bank_id)
    );
    if (bank_id && ifscCodeAsBank) {
      setValue("ifsc_code", ifscCodeAsBank.bank_global_ifsc);
    }
  }, [bank_id, bankdataOption, setValue]);

  // Populate form with existing data
  useEffect(() => {
    if (
      Number(params.addBank) > 0 &&
      bankData &&
      Number((bankData as unknown as BankData)?.bank_details_id) > 0
    ) {
      setValue("bank_id", (bankData as unknown as BankData)?.gb_id || "");
      setValue(
        "branch_name",
        (bankData as unknown as BankData)?.branch_name || ""
      );
      setValue(
        "account_type",
        (bankData as unknown as BankData)?.account_type || ""
      );
      setValue("ifsc_code", (bankData as unknown as BankData)?.ifsc_code || "");
      setValue(
        "account_number",
        (bankData as unknown as BankData)?.account_number || ""
      );
      setSelectedMethod((bankData as unknown as BankData)?.deposite_category);

      if (
        (bankData as unknown as BankData)?.deposite_category?.counter_deposit
      ) {
        setValue(
          "counter_deposit_minimum_amount",
          (bankData as unknown as BankData)?.counter_charges?.minimum_amount ||
            ""
        );
        setValue(
          "counter_deposit_maximum_amount",
          (bankData as unknown as BankData)?.counter_charges?.maximum_amount ||
            ""
        );
        setValue(
          "counter_deposit_Charge",
          (bankData as unknown as BankData)?.counter_charges?.Charge || ""
        );
        setValue(
          "counter_deposit_charge_type",
          (bankData as unknown as BankData)?.counter_charges?.charge_type || ""
        );
        setValue(
          "counter_deposit_hsn_sac",
          (bankData as unknown as BankData)?.counter_charges?.hsn_sac || ""
        );
      }

      if ((bankData as unknown as BankData)?.deposite_category?.cdm_deposit) {
        setValue(
          "cdm_deposit_minimum_amount",
          (bankData as unknown as BankData)?.cdm_charges?.minimum_amount || ""
        );
        setValue(
          "cdm_deposit_maximum_amount",
          (bankData as unknown as BankData)?.cdm_charges?.maximum_amount || ""
        );
        setValue(
          "cdm_deposit_Charge",
          (bankData as unknown as BankData)?.cdm_charges?.Charge || ""
        );
        setValue(
          "cdm_deposit_charge_type",
          (bankData as unknown as BankData)?.cdm_charges?.charge_type || ""
        );
        setValue(
          "cdm_deposit_hsn_sac",
          (bankData as unknown as BankData)?.cdm_charges?.hsn_sac || ""
        );
      }

      if (
        (bankData as unknown as BankData)?.deposite_category?.online_transaction
      ) {
        setValue(
          "online_transaction_minimum_amount",
          (bankData as unknown as BankData)?.online_charges?.minimum_amount ||
            ""
        );
        setValue(
          "online_transaction_maximum_amount",
          (bankData as unknown as BankData)?.online_charges?.maximum_amount ||
            ""
        );
        setValue(
          "online_transaction_Charge",
          (bankData as unknown as BankData)?.online_charges?.Charge || ""
        );
        setValue(
          "online_transaction_charge_type",
          (bankData as unknown as BankData)?.online_charges?.charge_type || ""
        );
        setValue(
          "online_transaction_hsn_sac",
          (bankData as unknown as BankData)?.online_charges?.hsn_sac || ""
        );
      }
    }
  }, [bankData, params.addBank]);

  return (
    <div className="w-full h-full">
      <form onSubmit={handleSubmit(handleSubmission)} className="h-full">
        <Breadcrumb
          firstLink="Bank Details"
          mainLink="Add Bank"
          title="Add Bank"
          submitBtn={true}
          cancel={true}
          OnCancel={() => router.push("/admin-managefunds/bank_list")}
          isSubmitting={isSubmitting}
        />
        <TableLayout ClassName="!h-[calc(100%-59px)]">
          <div className="overflow-auto h-full shadow-inner horizontal-scroll relative">
            <div className="w-full p-3">
              <p className="text-font14 text-textColor font-normal mb-2">
                Select Deposit Category
              </p>
              <div className="flex flex-wrap items-center justify-start w-full gap-x-2 md:gap-x-4">
                <DepositOption
                  name="counter"
                  isSelected={SelectedMethod.counter_deposit}
                  icon={<BsCash className="text-redColor size-9" />}
                  label="Counter Deposit"
                  onClick={() => toggleMethod("counter_deposit")}
                />
                <DepositOption
                  name="cdm"
                  isSelected={SelectedMethod.cdm_deposit}
                  icon={<MdTouchApp className="text-redColor size-9" />}
                  label="CDM Deposit"
                  onClick={() => toggleMethod("cdm_deposit")}
                />
                <DepositOption
                  name="online"
                  isSelected={SelectedMethod.online_transaction}
                  icon={<PiBankLight className="text-redColor size-9" />}
                  label="Online Transfer"
                  onClick={() => toggleMethod("online_transaction")}
                />
              </div>
            </div>
            <div className="w-full ">
              <div className="w-full border-b border-lineColor p-3">
                <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-x-4 ">
                  <FormAdminSelectStateValue
                    options={bankNameOption}
                    name="bank_id"
                    selectLabel="Select Bank"
                    setSelectSearchValue={setSearch}
                    control={control}
                    errors={errors}
                    selectedValue={selectedValue}
                    onChange={(value) => {
                      setSelectedValue(value);
                    }}
                    mandatory
                  />
                  <InputTable
                    type="text"
                    label="IFSC Code"
                    placeholder="IFSC Code"
                    InputName="ifsc_code"
                    errors={errors}
                    touched={true}
                    register={register}
                    mandatory
                  />
                  <InputTable
                    type="text"
                    label="Branch Name"
                    placeholder="Branch Name"
                    InputName="branch_name"
                    errors={errors}
                    touched={true}
                    register={register}
                    mandatory
                  />
                  <InputTable
                    type="text"
                    label="Account Number"
                    placeholder="Account Number"
                    InputName="account_number"
                    errors={errors}
                    touched={true}
                    register={register}
                    mandatory
                  />
                  <SelectInput
                    option={AccountTypeOption}
                    label="Account Type"
                    InputName="account_type"
                    // setSelectSearchValue={setSearch}
                    touched={true}
                    // setValue={setValue}
                    control={control}
                    errors={errors}
                    mandatory
                  />
                </div>
              </div>

              {Object.entries(SelectedMethod).map(([method, isSelected]) =>
                isSelected ? (
                  <React.Fragment key={method}>
                    <div className="w-full border-b p-3 border-lineColor">
                      <h5 className="text-redColor text-font16 font-semibold capitalize mb-1">
                        {method.replace("_", " ")}
                      </h5>
                      <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-x-4">
                        <InputTable
                          type="text"
                          label={`Minimum Amount`}
                          placeholder={`Minimum Amount`}
                          InputName={`${method}_minimum_amount`}
                          errors={errors}
                          touched={true}
                          register={register}
                          mandatory
                        />
                        <InputTable
                          type="text"
                          label={`Maximum Amount`}
                          placeholder={`Maximum Amount`}
                          InputName={`${method}_maximum_amount`}
                          errors={errors}
                          touched={true}
                          register={register}
                          mandatory
                        />
                        <SelectInput
                          option={ChargeRateTypeOption}
                          label="Charge Type"
                          InputName={`${method}_charge_type`}
                          // setSelectSearchValue={setSearch}
                          touched={true}
                          // setValue={setValue}
                          control={control}
                          errors={errors}
                          mandatory
                        />
                        <InputTable
                          type="text"
                          label={`Charge Amount`}
                          placeholder={`Charge Amount`}
                          InputName={`${method}_Charge`}
                          errors={errors}
                          touched={true}
                          register={register}
                          mandatory
                        />
                        <SelectInput
                          option={hsnoption}
                          label={`HSN/SAC`}
                          InputName={`${method}_hsn_sac`}
                          // setSelectSearchValue={setSearch}
                          touched={true}
                          // setValue={setValue}
                          control={control}
                          errors={errors}
                          mandatory
                        />
                      </div>
                    </div>
                  </React.Fragment>
                ) : null
              )}
            </div>
          </div>
        </TableLayout>
      </form>
    </div>
  );
};

export default Page;
