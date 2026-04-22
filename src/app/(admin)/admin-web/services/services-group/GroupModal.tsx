"use client";
import {
  handleAddServiceGroup,
  handleUpdateServiceGroup,
} from "@/apis/adminApis/web/ServiceGroupApis";
import InputTable from "@/app/(admin)/_AdminComponent/admin_forminputs/InputTable";
import TextArea from "@/app/(admin)/_AdminComponent/admin_forminputs/TextArea";
import { AdminContext } from "@/context/AdminContext";
import loader from "@/img/btnLoader.gif";
import { yupResolver } from "@hookform/resolvers/yup";
import Image from "next/image";
import React, { useEffect, useRef } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";

interface FormFields {
  service_group_id?: string;
  service_group_title: string;
  service_group_description: string;
}
interface Props {
  bannerModel: boolean;
  setBannerModel: React.Dispatch<React.SetStateAction<boolean>>;
  serviceGroupItem: FormFields;
  serviceGroupId?: number;
  onSuccess?: () => void;
}

export const serviceGroupSchema = yup.object().shape({
  service_group_title: yup
    .string()
    .required("Group name is required")
    .min(1, "Group name must be 1 or more characters long"),
  service_group_description: yup
    .string()
    .required("Description is required")
    .min(1, "Description must be 1 or more characters long"),
});
type Inputs = yup.InferType<typeof serviceGroupSchema>;

const GroupModal = ({
  setBannerModel,
  serviceGroupId = 0,
  bannerModel,
  serviceGroupItem,
  onSuccess,
}: Props) => {
  const { setAdminWalletChange } = AdminContext();

  const {
    setValue,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(serviceGroupSchema),
  });
  // const serviceGroupId = Number(serviceGroupItem?.service_group_id) || 0;
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const prepareFormData = (data: Inputs) => {
    const formData = new FormData();
    const formFields: FormFields = {
      service_group_id: serviceGroupId ? `${serviceGroupId}` : "0",
      service_group_title: data.service_group_title,
      service_group_description: data.service_group_description,
    };
    Object.entries(formFields).forEach(([key, value]) => {
      if (value) formData.append(key, value);
    });
    return formData;
  };

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const formData = prepareFormData(data);
    const handleApi =
      serviceGroupId > 0 ? handleUpdateServiceGroup : handleAddServiceGroup;

    const response = await handleApi(formData);

    if (response?.status === "success") {
      toast.success(
        `Service Group ${
          serviceGroupId > 0 ? "updated" : "created"
        } successfully`
      );
      reset();
      setAdminWalletChange(new Date().toString());
      setBannerModel(!bannerModel);
      onSuccess?.();
    } else {
      toast.error(
        response?.message ||
          `Couldn't ${serviceGroupId > 0 ? "update" : "create"} Service Group`
      );
    }
  };

  useEffect(() => {
    if (serviceGroupId > 0) {
      setValue("service_group_title", serviceGroupItem?.service_group_title);
      setValue(
        "service_group_description",
        serviceGroupItem?.service_group_description
      );
    } else {
      reset();
    }
  }, [serviceGroupItem, bannerModel]);

  return (
    <>
      {bannerModel && (
        <div className=" overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative  w-full max-w-[400px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md">
              <div className="px-3 py-[10px] w-full bg-grayColor rounded-t-md border-b border-lineColor ">
                <h5 className="text-textColor text-font16 font-semibold uppercase">
                  {serviceGroupId > 0
                    ? "Update Service Group"
                    : "Add Service Group"}
                </h5>
              </div>
              <div className="p-3 md:p-5 w-full">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <InputTable
                    type="text"
                    label="Service Group Name"
                    placeholder="Enter Service Group Name"
                    InputName="service_group_title"
                    errors={errors}
                    touched={true}
                    register={register}
                    mandatory
                  />
                  <TextArea
                    label="Description"
                    placeholder="Enter Service Group Description"
                    rows={3}
                    InputName="service_group_description"
                    errors={errors}
                    touched={true}
                    register={register}
                    mandatory
                  />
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
                        ) : serviceGroupId > 0 ? (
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

export default GroupModal;
