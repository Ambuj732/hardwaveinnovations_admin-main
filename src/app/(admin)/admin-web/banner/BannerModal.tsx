"use client";
import loader from "@/img/btnLoader.gif";
import { yupResolver } from "@hookform/resolvers/yup";
import Image from "next/image";
import React, { useRef, useEffect } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import * as yup from "yup";
import InputTable from "../../_AdminComponent/admin_forminputs/InputTable";
import TextArea from "../../_AdminComponent/admin_forminputs/TextArea";
import SelectInput from "../../_AdminComponent/admin_forminputs/SelectInput";
import InputFile from "../../_AdminComponent/admin_forminputs/InputFile";
import {
  handleBannerAddModel,
  handleBannerUpdateModel,
} from "@/apis/adminApis/web/BannerApis";
import toast from "react-hot-toast";
import { RxCrossCircled } from "react-icons/rx";
import { AdminContext } from "@/context/AdminContext";

const options = [
  { label: "Website banner (Size: 1512 X 600)", value: "WEB BANNER" },
  { label: "Mobile Banner (Size: 400 X 130)", value: "MOBILE BANNER" },
  { label: "Login page Banner (Size: 800 X 550)", value: "LOGIN PAGE BANNER" },
];
interface Props {
  bannerModel: boolean;
  setBannerModel: React.Dispatch<React.SetStateAction<boolean>>;
  bannerId?: number;
  bannerItem?: {
    banner_id: string;
    banner_image: string;
    banner_title: string;
    banner_type: string;
    banner_description: string;
    banner_status: string;
    custom_index: number;
    is_deactive: boolean;
  } | null;
  onSuccess?: () => void;
  setModel?: (val: boolean) => void;
  setBannerItem?: React.Dispatch<
    React.SetStateAction<{
      banner_id: string;
      banner_image: string;
      banner_title: string;
      banner_type: string;
      banner_description: string;
      banner_status: string;
      custom_index: number;
      is_deactive: boolean;
    } | null>
  >;
}

interface BannerSchema {
  banner_id?: string | null;
  banner_type: string;
  banner_title: string;
  banner_image?: FileList | null;
  banner_description: string;
  banner_url?: string | null;
}
const MAX_UPLOAD_SIZE = 5 * 1024 * 1024;

const bannerSchema = (
  existingImage: string | null
): yup.ObjectSchema<BannerSchema> =>
  yup.object().shape({
    banner_type: yup.string().required("Image type is required"),
    banner_title: yup.string().required("Title is required"),
    banner_image: existingImage
      ? yup.mixed<FileList>().notRequired()
      : yup
          .mixed<FileList>()
          .test(
            "fileSize",
            "File size must be less than 5MB",
            (file) =>
              !file || (file && file[0] && file[0].size <= MAX_UPLOAD_SIZE)
          )
          .required("Image is required"),
    banner_description: yup.string().required("Description is required"),
    banner_url: yup.string().notRequired(),
    banner_id: yup.string().notRequired(),
  });

const BannerModal = ({
  setBannerModel,
  bannerModel,
  bannerId = 0,
  bannerItem,
  setBannerItem,
  onSuccess,
}: Props) => {
  const { setAdminWalletChange } = AdminContext();
  const {
    register,
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BannerSchema>({
    mode: "all",
    resolver: yupResolver(bannerSchema(bannerItem?.banner_image ? null : null)),
    defaultValues: {
      banner_title: "",
      banner_type: "",
      banner_description: "",
      banner_url: "",
      banner_image: undefined,
      banner_id: undefined,
    },
  });

  // File input ref for reset
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const prepareFormData = (data: FieldValues) => {
    const formData = new FormData();
    const formFields: BannerSchema = {
      banner_id: bannerId > 0 ? `${bannerId}` : "0",
      banner_title: data.banner_title,
      banner_description: data.banner_description,
      banner_image: data.banner_image
        ? data.banner_image[0]
        : bannerItem?.banner_image,
      banner_type: data.banner_type,
    };
    Object.entries(formFields).forEach(([key, value]) => {
      if (value) formData.append(key, value as File | string);
    });
    return formData;
  };

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const formData = prepareFormData(data);
    const handleApi =
      bannerId > 0 ? handleBannerUpdateModel : handleBannerAddModel;

    const response = await handleApi(formData);

    if (response?.status === "success") {
      toast.success(
        `Banner ${bannerId > 0 ? "updated" : "created"} successfully`
      );
      reset();
      setBannerModel(!bannerModel);
      onSuccess?.();
      setAdminWalletChange(String(new Date()));
    } else {
      toast.error(
        response?.message ||
          `Couldn't ${bannerId > 0 ? "update" : "create"} banner`
      );
    }
  };

  useEffect(() => {
    if (bannerId > 0) {
      setValue("banner_title", bannerItem?.banner_title || "");
      setValue("banner_type", bannerItem?.banner_type || "");
      setValue("banner_description", bannerItem?.banner_description || "");
      // setValue("banner_url", bannerItem?.banner_url || "");
      // setValue("banner_image", bannerItem?.banner_image || "");
      // banner_type: bannerItem.banner_type || "",
      // banner_description: bannerItem.banner_description || "",
      // banner_url: bannerItem.banner_url || "",
      // banner_image: undefined,
      // banner_id: bannerItem.banner_id || undefined,
    } else {
      reset();
    }
  }, [bannerItem, bannerModel]);

  return (
    <>
      {bannerModel && (
        <div className=" overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative  w-full max-w-[400px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md">
              <div className="px-3 py-[10px] w-full bg-grayColor rounded-t-md border-b border-lineColor ">
                <h5 className="text-textColor text-font16 font-semibold uppercase">
                  {bannerId > 0 ? "Edit banner" : "Add banners"}
                </h5>
              </div>
              <div className="p-3 md:px-5 w-full">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <InputTable
                    type="text"
                    label="Add Title"
                    placeholder="Enter Title"
                    InputName="banner_title"
                    errors={errors}
                    touched={true}
                    register={register}
                    mandatory
                  />
                  <SelectInput
                    option={options}
                    label="Select Banner Type"
                    placeholder="Select Banner Type"
                    InputName="banner_type"
                    errors={errors}
                    touched={true}
                    control={control}
                    mandatory
                  />
                  <TextArea
                    label="Description"
                    placeholder="Description here.."
                    rows={3}
                    InputName="banner_description"
                    errors={errors}
                    touched={true}
                    register={register}
                    ClassName="!mb-2"
                    mandatory
                  />
                  {bannerId > 0 &&
                  bannerItem?.banner_image &&
                  typeof bannerItem.banner_image === "string" ? (
                    <>
                      <p className="text-textColor text-font14 mb-1 font-normal capitalize">
                        Image Preview
                      </p>
                      <div className="mb-2 flex  gap-2 justify-between border border-lineColor rounded-[4px]">
                        <div>
                          {/* <InputLable inputLable="Image Preview" /> */}
                          <Image
                            src={`${bannerItem.banner_image}`}
                            width={3000}
                            height={100}
                            alt=""
                            className="w-[200px] max-h-[100px] border border-border"
                          />
                        </div>
                        <div className="flex items-start justify-start h-full">
                          <button
                            type="button"
                            onClick={() => {
                              setBannerItem?.({
                                ...bannerItem,
                                banner_image: "",
                              });
                            }}
                            className="text-fontSize15 text-red-500 p-2"
                          >
                            <RxCrossCircled />
                          </button>
                        </div>
                      </div>
                    </>
                  ) : (
                    <InputFile
                      type="file"
                      label="Upload Image"
                      InputName="banner_image"
                      errors={errors}
                      touched={true}
                      register={register}
                      mandatory
                    />
                  )}
                  <div className="relative w-full mt-5 justify-center flex gap-x-3">
                    <button
                      type="button"
                      className="redBtn"
                      onClick={() => {
                        setBannerModel(false);
                        reset();
                        if (fileInputRef.current)
                          fileInputRef.current.value = "";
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
                        ) : bannerId > 0 ? (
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

export default BannerModal;
