"use client";
import {
  handleHsnAddModel,
  handleHsnUpdateModel,
} from "@/apis/adminApis/master/HsnApis";
import { AdminContext } from "@/context/AdminContext";
import loader from "@/img/btnLoader.gif";
import { yupResolver } from "@hookform/resolvers/yup";
import Image from "next/image";
import React, { useEffect } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";
import InputTable from "../../_AdminComponent/admin_forminputs/InputTable";
import TextArea from "../../_AdminComponent/admin_forminputs/TextArea";

const hsnSchema = yup.object().shape({
  hsnsac_code: yup
    .string()
    .required("HSN/SAC code is required")
    .min(6, "HSN/SAC code must be at least 6 characters long")
    .max(14, "HSN/SAC code must be at most 14 characters long")
    .matches(/^[a-zA-Z0-9]+$/, "HSN/SAC code must be alphanumeric"),
  tax_rate: yup
    .string()
    .required("Tax rate must be provided")
    .matches(
      /^(100(\.0{1,2})?|[1-9]?\d(\.\d{1,2})?)$/,
      "Tax rate must be a valid percentage"
    ),

  description: yup.string().required("Description is required"),
});

type Inputs = yup.InferType<typeof hsnSchema>;

interface HsnModelProps {
  model: boolean;
  setModel: React.Dispatch<React.SetStateAction<boolean>>;
  hsnItem: Record<string, string>;
}

const HsnModal = ({ setModel, model, hsnItem }: HsnModelProps) => {
  const { setAdminWalletChange } = AdminContext();

  const {
    setValue,
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(hsnSchema),
  });

  const hsnId = Number(hsnItem?.hsnsac_id) || 0;

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const formData = new FormData();
    if (hsnId > 0) {
      formData.append("hsnsac_id", hsnId.toString());
    }
    formData.append("hsnsac_code", data.hsnsac_code);
    formData.append("tax_rate", data.tax_rate);
    formData.append("description", data.description);

    const response =
      hsnId > 0
        ? await handleHsnUpdateModel(formData)
        : await handleHsnAddModel(formData);

    if (response?.status === "success") {
      toast.success(`HSNSAC ${hsnId > 0 ? "updated" : "created"} successfully`);
      setAdminWalletChange(new Date().toString());
      reset();
      setModel(false);
    } else {
      toast.error(
        response?.message ||
          `Couldn't ${hsnId > 0 ? "update" : "create"} hsnsac`
      );
    }
  };

  useEffect(() => {
    if (hsnId > 0) {
      setValue("hsnsac_code", hsnItem?.hsnsac_code);
      setValue("tax_rate", hsnItem?.tax_rate);
      setValue("description", hsnItem?.description);
    } else {
      reset();
    }
  }, [hsnItem, model]);

  return (
    <>
      {model && (
        <div className=" overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative  w-full max-w-[400px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md">
              <div className="px-3 py-3 w-full bg-grayColor rounded-t-md border-b border-lineColor ">
                <h5 className="text-textColor text-font16 font-semibold uppercase">
                  Add HSN / SAC
                </h5>
              </div>
              <div className="p-3 md:p-5 w-full">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <InputTable
                    type="text"
                    label="HSN/SAC Code"
                    placeholder="Enter HSN/SAC Code"
                    InputName="hsnsac_code"
                    errors={errors}
                    touched={true}
                    register={register}
                    mandatory
                  />
                  <InputTable
                    type="text"
                    label="Tax Rate (%)"
                    placeholder="Enter Tax Rate (%)"
                    InputName="tax_rate"
                    errors={errors}
                    touched={true}
                    register={register}
                    mandatory
                  />
                  <TextArea
                    label="Description"
                    placeholder="Enter description"
                    rows={3}
                    InputName="description"
                    errors={errors}
                    touched={true}
                    register={register}
                    mandatory
                  />

                  <div className="relative w-full justify-center flex gap-x-3">
                    <button
                      type="button"
                      className="redBtn"
                      onClick={() => {
                        setModel(false);
                        reset();
                      }}
                    >
                      cancel
                    </button>
                    <button
                      type="submit"
                      className="redBtn"
                      disabled={isSubmitting}
                    >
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
                        ) : hsnId > 0 ? (
                          "Update"
                        ) : (
                          "Submit"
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

export default HsnModal;
