"use client";
import {
  handlePartnerAddModel,
  handlePartnerUpdateModel,
} from "@/apis/adminApis/web/PartnerApis";
import loader from "@/img/btnLoader.gif";
import { yupResolver } from "@hookform/resolvers/yup";
import Image from "next/image";
import React, { useEffect } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { RxCrossCircled } from "react-icons/rx";
import * as yup from "yup";
import InputFile from "../../_AdminComponent/admin_forminputs/InputFile";
import InputTable from "../../_AdminComponent/admin_forminputs/InputTable";
import TextArea from "../../_AdminComponent/admin_forminputs/TextArea";
import { AdminContext } from "@/context/AdminContext";

interface PartnermodelProps {
  bannerModel: boolean;
  partnerId: number;
  setBannerModel: React.Dispatch<React.SetStateAction<boolean>>;
  onSuccess?: () => void;
  partnerItem?: {
    partners_id: string;
    partners_name: string;
    partners_logo_image: string;
    partners_description: string;
    is_deactive: boolean;
    custom_index: number;
  };
  setPartnerItem?: React.Dispatch<
    React.SetStateAction<{
      partners_id: string;
      partners_name: string;
      partners_logo_image: string;
      partners_description: string;
      is_deactive: boolean;
      custom_index: number;
    }>
  >;
}

interface PartnerSchema {
  partners_id?: yup.Maybe<string>;
  partners_name: string;
  partners_logo_image?: yup.Maybe<FileList>;
  partners_description: string;
}

const MAX_UPLOAD_SIZE = 5 * 1024 * 1024;

const partnerSchema = (
  existingImage: string | null
): yup.ObjectSchema<PartnerSchema> =>
  yup.object().shape({
    partners_name: yup
      .string()
      .required("Partner name is required")
      .min(1, "Partner name must be 1 or more characters long"),
    partners_logo_image: existingImage
      ? yup.mixed<FileList>().notRequired()
      : yup
          .mixed<FileList>()
          .test(
            "fileSize",
            "File size must be less than 5MB",
            (file) =>
              !file || (file && file[0] && file[0].size <= MAX_UPLOAD_SIZE)
          )
          .required(),
    partners_description: yup
      .string()
      .required("Description is required")
      .min(1, "Description must be 1 or more characters long"),
    partners_id: yup.string().notRequired(),
  });

const PartnerModal = ({
  partnerId,
  setBannerModel,
  bannerModel,
  partnerItem,
  setPartnerItem,
  onSuccess,
}: PartnermodelProps) => {
  const { setAdminWalletChange } = AdminContext();
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "all",
    resolver: yupResolver(
      partnerSchema(partnerItem?.partners_logo_image || null)
    ),
  });

  // Function to prepare form data for both add and update
  const prepareFormData = (data: FieldValues) => {
    const formData = new FormData();
    const formFields: PartnerSchema = {
      partners_id: partnerId > 0 ? `${partnerId}` : "0",
      partners_name: data.partners_name,
      partners_description: data.partners_description,
      partners_logo_image: data.partners_logo_image
        ? data.partners_logo_image[0]
        : partnerItem?.partners_logo_image,
    };
    Object.entries(formFields).forEach(([key, value]) => {
      if (value) formData.append(key, value);
    });
    return formData;
  };

  const onSubmit: SubmitHandler<PartnerSchema> = async (data) => {
    const formData = prepareFormData(data);
    const handleApi =
      partnerId > 0 ? handlePartnerUpdateModel : handlePartnerAddModel;

    const response = await handleApi(formData);

    if (response?.status === "success") {
      toast.success(
        `Partner ${partnerId > 0 ? "updated" : "created"} successfully`
      );
      reset();
      setBannerModel(!bannerModel);
      onSuccess?.();
      setAdminWalletChange(new Date().toString());
    } else {
      toast.error(
        response?.message ||
          `Couldn't ${partnerId > 0 ? "update" : "create"} partner`
      );
    }
  };

  useEffect(() => {
    if (partnerId > 0) {
      setValue("partners_name", partnerItem?.partners_name || "");
      setValue("partners_description", partnerItem?.partners_description || "");
    } else {
      reset();
    }
  }, [partnerItem, bannerModel]);

  return (
    <>
      {bannerModel && (
        <div className=" overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative  w-full max-w-[400px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md">
              <div className="px-3 py-[10px] w-full bg-grayColor rounded-t-md border-b border-lineColor ">
                <h5 className="text-textColor text-font16 font-semibold uppercase">
                  {partnerId > 0 ? "Edit Partner" : "Add Partner"}
                </h5>
              </div>
              <div className="p-3 md:p-5 w-full">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <InputTable
                    type="text"
                    label="Partner Name"
                    placeholder="Enter Partner Name"
                    InputName="partners_name"
                    errors={errors}
                    touched={true}
                    register={register}
                    mandatory
                  />
                  {partnerId && partnerItem?.partners_logo_image ? (
                    <>
                      <p className="text-textColor text-font14 mb-1 font-normal capitalize">
                        Image Preview
                      </p>
                      <div className="mb-2 flex  gap-2 justify-between border border-lineColor rounded-[3px]">
                        <div>
                          {/* <InputLable inputLable="Image Preview" /> */}
                          <Image
                            src={`${partnerItem?.partners_logo_image}`}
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
                              setPartnerItem?.({
                                ...partnerItem,
                                partners_logo_image: "",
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
                      InputName="partners_logo_image"
                      errors={errors}
                      touched={true}
                      register={register}
                      mandatory
                    />
                  )}
                  <TextArea
                    label="description"
                    placeholder="Enter partners description"
                    rows={3}
                    InputName="partners_description"
                    errors={errors}
                    touched={true}
                    register={register}
                    mandatory
                  />
                  <div className="relative w-full mt-5 justify-center flex gap-x-3">
                    <button
                      type="button"
                      className="redBtn"
                      onClick={() => setBannerModel(false)}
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
                        ) : partnerId > 0 ? (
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

export default PartnerModal;
