"use client";
import { handleserialNumberExportModel } from "@/apis/adminApis/device/serialNumberApis";
import useAdminGetData from "@/hooks/AdminHooks/useAdminGetData";
import loader from "@/img/btnLoader.gif";
import { yupResolver } from "@hookform/resolvers/yup";
import Image from "next/image";
import React, { useState } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";
import SelectInput from "../../_AdminComponent/admin_forminputs/SelectInput";

const options = [
  { value: "chocolate", label: "Chocolate" },
  { value: "strawberry", label: "Strawberry" },
  { value: "vanilla", label: "Vanilla" },
];
type Inputs = {
  product_id: string;
};

const exportSchema: yup.ObjectSchema<Inputs> = yup.object({
  product_id: yup.string().required("Product id must be provided"),
});
const DeviceExportModal = ({
  model,
  setModel,
}: {
  model: boolean;
  setModel: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const [selectedValue, setSelectedValue] = useState<{
    value: string;
    label: string;
  } | null>(null);
  // const { allData: productOptions, setSelectSearchValue } =
  //   useAdminGetDataForSelect({
  //     URL: "admin_hub/device-product/",
  //     label: "name",
  //     value: "dp_id",
  //   });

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
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "all",
    resolver: yupResolver(exportSchema),
  });

  const handleDownload = ({ fileUrl }: { fileUrl: string }) => {
    const encodedUrl = encodeURIComponent(fileUrl);
    const proxyUrl = `https://partner.tapipe.in/api/proxy-download?url=${encodedUrl}`;

    const link = document.createElement("a");
    link.href = proxyUrl;
    link.setAttribute("download", ""); // optional, the API already handles headers
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const onsubmit: SubmitHandler<FieldValues> = async (data) => {
    const formData = new FormData();
    formData.append("product_id", data.product_id);
    formData.append("export_serial_file", "true");

    const response = await handleserialNumberExportModel(formData);
    if (response?.status === "success") {
      toast.success("serial number exported successfully");
      reset();
      setModel(false);
      handleDownload({ fileUrl: response.file_url });
    } else {
      toast.error(response?.message || "couldn't export serial number.");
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
                  export serial number
                </h5>
              </div>
              <div className="p-3 w-full">
                <form onSubmit={handleSubmit(onsubmit)}>
                  <SelectInput
                    option={productOptions}
                    label="product id"
                    InputName="product_id"
                    errors={errors}
                    touched={true}
                    control={control}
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

export default DeviceExportModal;
