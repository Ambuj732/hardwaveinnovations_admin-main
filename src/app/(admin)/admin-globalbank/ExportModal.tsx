"use client";
import { handleGlobalBankModel } from "@/apis/adminApis/GlobalBankApis";
import loader from "@/img/btnLoader.gif";
import Image from "next/image";
import React from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import SelectInput from "../_AdminComponent/admin_forminputs/SelectInput";

const options = [
  { value: "blank", label: "Blank" },
  { value: "existing", label: "Existing" },
];

const ExportModal = ({
  model,
  setModel,
}: {
  model: boolean;
  setModel: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const {
    handleSubmit,
    formState: { errors, isSubmitting },
    control,
  } = useForm();

  const handelSubmit: SubmitHandler<FieldValues> = async (data) => {
    const formData = new FormData();
    if (data.bank_id === "blank") {
      formData.append("is_blank", "true");
    } else {
      formData.append("is_export", "true");
    }
    const response = await handleGlobalBankModel(formData);
    if (response?.status === "success") {
      toast.success(response.message);
      setModel(false);
      window.open(response?.data, "_blank");
    } else {
      toast.error(response?.message || response?.detail);
    }
  };

  return (
    <>
      {model && (
        <div className=" overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative  w-full max-w-[350px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md">
              <div className="px-3 py-3 w-full bg-grayColor rounded-t-md border-b border-lineColor ">
                <h5 className="text-textColor text-font16 font-semibold uppercase">
                  Export Global Bank
                </h5>
              </div>
              <div className="p-3 md:p-4 w-full">
                <form onSubmit={handleSubmit(handelSubmit)}>
                  <SelectInput
                    option={options}
                    label="Select Bank"
                    InputName="bank_id"
                    errors={errors}
                    touched={true}
                    control={control}
                  />
                  <div className="relative w-full mt-5 justify-center flex gap-x-3">
                    <button
                      type="button"
                      className="redBtn"
                      onClick={() => setModel(false)}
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
                          "export"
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

export default ExportModal;
