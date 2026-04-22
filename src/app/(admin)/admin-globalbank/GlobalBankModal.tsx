"use client";
import {
  handleGlobalBankModel,
  handleGlobalBankUpdateModel,
} from "@/apis/adminApis/GlobalBankApis";
import { AdminContext } from "@/context/AdminContext";
import loader from "@/img/btnLoader.gif";
import { yupResolver } from "@hookform/resolvers/yup";
import Image from "next/image";
import React, { useEffect } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";
import InputTable from "../_AdminComponent/admin_forminputs/InputTable";

interface Props {
  modal: boolean;
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}

// Define schema for validation
const GlobalSchema = yup.object().shape({
  bank_name: yup.string().required("Bank name is required"),
  bank_short_name: yup.string().required("Bank short name is required"),
  ifsc_code: yup.string().notRequired(),
  dmt_fino_id: yup.string().notRequired(),
  dmt_nsdl_id: yup.string().notRequired(),
  dmt_airtel_id: yup.string().notRequired(),
});

// Infer input type from schema
type InputType = yup.InferType<typeof GlobalSchema>;

type GlobalBankModalProps = {
  modal: boolean;
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
  globalBankUpdateItem: Record<string, string>;
  setGlobalBankUpdateItem: React.Dispatch<
    React.SetStateAction<Record<string, string>>
  >;
};

const GlobalBankModal = ({
  modal,
  setModal,
  globalBankUpdateItem,
  setGlobalBankUpdateItem,
}: GlobalBankModalProps) => {
  const { setAdminWalletChange } = AdminContext();

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InputType>({
    mode: "all",
    resolver: yupResolver(
      GlobalSchema as unknown as yup.ObjectSchema<InputType>
    ),
  });

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const formData = new FormData();
    formData.append("bank_name", data.bank_name);
    formData.append("bank_short_name", data.bank_short_name);
    formData.append("ifsc_code", data.ifsc_code || "");

    if (globalBankUpdateItem?.gb_id) {
      formData.append("gb_id", globalBankUpdateItem.gb_id);
      formData.append("dmt_fino_id", data.dmt_fino_id || "");
      formData.append("dmt_nsdl_id", data.dmt_nsdl_id || "");
      formData.append("dmt_airtel_id", data.dmt_airtel_id || "");
    }

    const response = globalBankUpdateItem?.gb_id
      ? await handleGlobalBankUpdateModel(formData)
      : await handleGlobalBankModel(formData);

    if (response?.status === "success") {
      toast.success(response.message);
      setModal(false);
      setAdminWalletChange(response);
      reset();
      setGlobalBankUpdateItem({});
    } else {
      toast.error(response?.message || "Something went wrong");
    }
  };

  useEffect(() => {
    if (Number(globalBankUpdateItem?.gb_id) > 0) {
      setValue("bank_name", globalBankUpdateItem?.bank_name || "");
      setValue("bank_short_name", globalBankUpdateItem?.bank_short_name || "");
      setValue("ifsc_code", globalBankUpdateItem?.bank_global_ifsc || "");
      setValue("dmt_fino_id", globalBankUpdateItem?.dmt_fino_id || "");
      setValue("dmt_nsdl_id", globalBankUpdateItem?.dmt_nsdl_id || "");
      setValue("dmt_airtel_id", globalBankUpdateItem?.dmt_airtel_id || "");
    } else {
      reset();
    }
  }, [globalBankUpdateItem]);

  return (
    <>
      {modal && (
        <div className=" overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative  w-full max-w-[350px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md">
              <div className="px-3 py-3 w-full bg-grayColor rounded-t-md border-b border-lineColor ">
                <h5 className="text-textColor text-font16 font-semibold uppercase">
                  {globalBankUpdateItem?.gb_id
                    ? "Update Global Bank"
                    : "Add Global Bank"}
                </h5>
              </div>
              <div className="p-3 w-full">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <InputTable
                    type="text"
                    label="Bank Name"
                    InputName="bank_name"
                    placeholder="Enter Bank Name"
                    errors={errors}
                    touched={true}
                    register={register}
                    mandatory
                  />
                  <InputTable
                    type="text"
                    label="Bank Short Name"
                    InputName="bank_short_name"
                    placeholder="Enter Bank Short Name"
                    errors={errors}
                    touched={true}
                    register={register}
                    mandatory
                  />
                  <InputTable
                    type="text"
                    label="IFSC Code"
                    InputName="ifsc_code"
                    errors={errors}
                    touched={true}
                    register={register}
                  />

                  {globalBankUpdateItem?.gb_id && (
                    <>
                      <InputTable
                        type="text"
                        label="DMT Fino ID"
                        InputName="dmt_fino_id"
                        errors={errors}
                        touched={true}
                        register={register}
                      />
                      <InputTable
                        type="text"
                        label="DMT NSDL ID"
                        InputName="dmt_nsdl_id"
                        errors={errors}
                        touched={true}
                        register={register}
                      />
                      <InputTable
                        type="text"
                        label="DMT Airtel ID"
                        InputName="dmt_airtel_id"
                        errors={errors}
                        touched={true}
                        register={register}
                      />
                    </>
                  )}

                  <div className="relative w-full mt-5 justify-center flex gap-x-3">
                    <button
                      type="button"
                      className="redBtn"
                      onClick={() => setModal(false)}
                    >
                      cancel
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

export default GlobalBankModal;
