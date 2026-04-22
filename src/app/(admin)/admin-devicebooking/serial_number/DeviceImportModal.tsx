"use client";
import { handleserialNumberExportModel } from "@/apis/adminApis/device/serialNumberApis";
import { AdminContext } from "@/context/AdminContext";
import useAdminGetData from "@/hooks/AdminHooks/useAdminGetData";
import loader from "@/img/btnLoader.gif";
import { yupResolver } from "@hookform/resolvers/yup";
import Image from "next/image";
import React, { useState } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";
import FormAdminSelectStateValue from "../../_AdminComponent/admin_forminputs/FormAdminSelectStateValue";
import InputFile from "../../_AdminComponent/admin_forminputs/InputFile";
const MAX_UPLOAD_SIZE = 1024 * 1024 * 3;
type Inputs = {
  product_id: string;
  serial_file?: FileList;
};

const exportSchema: yup.ObjectSchema<Inputs> = yup.object({
  product_id: yup.string().required("Product id must be provided"),
  serial_file: yup
    .mixed<FileList>()
    .required("Please upload shop image")
    .test("fileSize", "File size must be less than 500KB", (file) => {
      return !file || (file[0] && file[0].size <= MAX_UPLOAD_SIZE);
    }),
});

const DeviceImportModal = ({
  model,
  setModel,
}: {
  model: boolean;
  setModel: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const { setAdminWalletChange } = AdminContext();

  const [selectedValue, setSelectedValue] = useState<{
    value: string;
    label: string;
  } | null>(null);

  const { allData: productData, setSearch } = useAdminGetData({
    URL: "admin_hub/device-product/",
  });

  const productOptions = productData?.map(
    (item: { name: string; dp_id: string }) => ({
      label: item.name,
      value: item.dp_id,
    })
  );

  const {
    handleSubmit,
    reset,
    control,
    register,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "all",
    resolver: yupResolver(exportSchema),
  });
  console.log("errors::: ", errors);
  const onsubmit: SubmitHandler<FieldValues> = async (data) => {
    console.log("data::: ", data);
    const formData = new FormData();
    formData.append("product_id", data.product_id);
    formData.append("serial_file", data.serial_file[0]);

    const response = await handleserialNumberExportModel(formData);
    if (response?.status === "success") {
      toast.success(response?.message);
      reset();
      setModel(false);
      setAdminWalletChange(new Date().toString());
    } else {
      toast.error(response?.message || "couldn't import serial number.");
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
                  import serial number
                </h5>
              </div>
              <div className="p-3 w-full">
                <form onSubmit={handleSubmit(onsubmit)}>
                  <FormAdminSelectStateValue
                    options={productOptions}
                    selectLabel="Select Bank"
                    name="product_id"
                    errors={errors}
                    control={control}
                    setSelectSearchValue={setSearch}
                    selectedValue={selectedValue}
                    onChange={(selected) => {
                      setSelectedValue(selected);
                    }}
                    mandatory
                  />
                  <InputFile
                    type="file"
                    label="serial number file"
                    InputName="serial_file"
                    errors={errors}
                    register={register}
                    mandatory
                    accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
                  />
                  <div className="relative w-full justify-center flex gap-x-3">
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

export default DeviceImportModal;
