"use client";
import {
  handleAddServiceSubmit,
  handleUpdateServiceSubmit,
} from "@/apis/adminApis/web/ServicesApis";
import InputTable from "@/app/(admin)/_AdminComponent/admin_forminputs/InputTable";
import SelectInput from "@/app/(admin)/_AdminComponent/admin_forminputs/SelectInput";
import Breadcrumb from "@/component/global/Breadcrumb";
import DeleteModel from "@/component/global/DeleteModel";
import MainLoader from "@/component/global/MainLoader";
import useAdminGetData from "@/hooks/AdminHooks/useAdminGetData";
import useAdminGetDataForSelect from "@/hooks/AdminHooks/useAdminGetDataForSelect";
import { yupResolver } from "@hookform/resolvers/yup";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { Control, FieldValues, SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";
const TextEditor = dynamic(
  () => import("@/app/(admin)/_AdminComponent/TextEditor"),
  {
    ssr: false,
  }
);

interface FormFields {
  service_title: string;
  service_description: string;
  services_group?: yup.Maybe<string>;
}

interface ImageHandlerOptions {
  maxWidth?: number;
  maxHeight?: number;
  showToastOnError?: boolean;
}

const webServiceSchema: yup.ObjectSchema<FormFields> = yup.object().shape({
  service_title: yup.string().required("service title is required"),
  service_description: yup.string().required("Description is required"),
  services_group: yup.string().notRequired(),
});

// check the size of image
const validateImageDimensions = (
  file: File,
  maxWidth: number,
  maxHeight: number
) => {
  return new Promise<{ valid: boolean; message?: string }>((resolve) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      const img = new window.Image();
      img.onload = () => {
        const { width, height } = img;
        if (width <= maxWidth && height <= maxHeight) {
          resolve({ valid: true });
        } else {
          resolve({
            valid: false,
            message: `Image dimensions should be at most ${maxWidth}x${maxHeight}px. Uploaded: ${width}x${height}px.`,
          });
        }
      };

      if (typeof e.target?.result === "string") {
        img.src = e.target.result;
      }
    };

    reader.readAsDataURL(file);
  });
};

function useImageHandler(
  initialValue: string | null = null,
  options: ImageHandlerOptions = {}
) {
  const [image, setImage] = React.useState<File | string | null>(initialValue);
  const [preview, setPreview] = React.useState<string | null>(
    typeof initialValue === "string" ? initialValue : null
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const { maxWidth, maxHeight, showToastOnError } = options;

      if (maxWidth && maxHeight) {
        const { valid, message } = await validateImageDimensions(
          file,
          maxWidth,
          maxHeight
        );

        if (!valid) {
          if (showToastOnError) {
            toast.error(message || "Invalid image dimensions.");
          }
          return;
        }
      }

      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemoveImage = () => {
    setImage(null);
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return {
    image,
    setImage,
    preview,
    setPreview,
    fileInputRef,
    handleImageChange,
    handleUploadClick,
    handleRemoveImage,
  };
}

interface Service {
  service_title: string;
  service_sub_title: string;
  service_description: string;
  services_group?: string;
  service_alignment?: string;
  service_image?: {
    home_page_image?: string;
    service_images?: string;
  };
  // Add other fields as needed
}

const Page = () => {
  const router = useRouter();
  const { serviceId } = useParams();

  const [deleteModel, setDeleteModel] = useState(false);
  const [alignment, setAlignment] = useState("");
  const homeImageHandler = useImageHandler(null, {
    maxWidth: 65,
    maxHeight: 65,
    showToastOnError: true,
  });
  const aboutImageHandler = useImageHandler(null, {
    maxWidth: 1080,
    maxHeight: 600,
    showToastOnError: true,
  });

  const { allData: serviceGroupOption, setSelectSearchValue } =
    useAdminGetDataForSelect({
      URL: "admin_web/service/group/",
      label: "service_group_title",
      value: "service_group_id",
    });

  const {
    allData: updateService,
    loading,
  }: { allData: Service[]; loading: boolean } = useAdminGetData({
    URL: "admin_web/service/",
    ...(serviceId && { payload: { service_id: serviceId } }),
  });

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } = useForm<any>({
    resolver: yupResolver(webServiceSchema),
  });

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const fieldsToCheck = ["service_description"];
    for (const field of fieldsToCheck) {
      if (data[field] === "<p><br></p>") {
        const fieldName = field.replace(/_desc$/, "").replace(/_/g, " ");
        toast.error(`${fieldName} cannot be empty.`);
        return;
      }
    }
    const formData = new FormData();
    formData.append("service_title", data.service_title);
    formData.append("service_sub_title", data.sub_title);
    formData.append("service_description", data.service_description);
    formData.append("services_group", data.services_group || "");
    formData.append("service_alignment", alignment.toUpperCase());
    if (typeof homeImageHandler.image === "string") {
      formData.append("home_page_image_str", homeImageHandler.image);
    } else {
      formData.append("home_page_image", homeImageHandler.image as File);
    }
    if (typeof aboutImageHandler.image === "string") {
      formData.append("service_image_str", aboutImageHandler.image);
    } else {
      formData.append("service_image", aboutImageHandler.image as File);
    }
    if (Number(serviceId) > 0) {
      formData.append("service_id", serviceId as string);
    }
    const response =
      Number(serviceId) > 0
        ? await handleUpdateServiceSubmit(formData)
        : await handleAddServiceSubmit(formData);
    if (response?.status === "success") {
      toast.success(
        `Service ${Number(serviceId) > 0 ? "updated" : "created"} successfully`
      );
      router.back();
    } else {
      toast.error(
        response?.message ||
          `Couldn't ${Number(serviceId) > 0 ? "update" : "create"} service`
      );
    }
  };

  useEffect(() => {
    if (updateService && updateService.length > 0) {
      setValue("service_title", updateService[0]?.service_title);
      setValue("sub_title", updateService[0].service_sub_title);
      setValue("service_description", updateService[0].service_description);
      setValue("services_group", updateService[0].services_group);

      if (updateService[0]?.service_alignment) {
        setAlignment(updateService[0].service_alignment.toLowerCase());
      }
      if (updateService[0]?.service_image) {
        homeImageHandler.setImage(
          updateService[0]?.service_image?.home_page_image ?? null
        );
        homeImageHandler.setPreview(
          updateService[0]?.service_image?.home_page_image ?? null
        );
      }
      if (updateService[0]?.service_image) {
        aboutImageHandler.setImage(
          updateService[0]?.service_image?.service_images ?? null
        );
        aboutImageHandler.setPreview(
          updateService[0]?.service_image?.service_images ?? null
        );
      }
    }
  }, [updateService, setValue]);

  if (loading) {
    return <MainLoader />;
  }

  return (
    <div className="w-full h-full">
      <DeleteModel setModel={setDeleteModel} model={deleteModel} />
      <form className="h-full w-full" onSubmit={handleSubmit(onSubmit)}>
        <Breadcrumb
          title="services"
          firstLink="Web"
          mainLink="services"
          submitBtn={true}
          cancel={true}
          OnCancel={() => router.push("../services")}
          isSubmitting={isSubmitting}
        />

        <div className="overflow-auto h-[calc(100%-59px)] shadow-inner horizontal-scroll relative">
          <div className="grid grid-cols-12 h-full">
            <div className="col-span-full md:col-span-3">
              <div className="h-full border-e border-lineColor  w-full">
                <div className="border-b border-lineColor px-3 pt-3 w-full">
                  <InputTable
                    type="text"
                    label="Service Title"
                    placeholder="Enter Service Title"
                    InputName="service_title"
                    errors={errors}
                    touched={true}
                    register={register}
                  />
                  <InputTable
                    type="text"
                    label="Sub Title"
                    placeholder="Enter Sub Title"
                    InputName="sub_title"
                    errors={errors}
                    touched={true}
                    register={register}
                  />
                  <div className="w-full mb-4">
                    <p className="text-font14 text-textColor mb-2 capitalize">
                      Select Alignment
                    </p>
                    <div className="flex items-center gap-6 ps-1">
                      <label className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name="alignment"
                          value="right"
                          className="appearance-none w-[10px] h-[10px] rounded-full border-2 border-red-600 checked:bg-red-600 checked:border-red-600 checked:ring-2 checked:ring-offset-2 checked:ring-red-500"
                          checked={alignment === "right"}
                          onChange={() => setAlignment("right")}
                        />
                        <span className="ml-3 text-font15 font-normal text-textColor">
                          Right
                        </span>
                      </label>
                      <label className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name="alignment"
                          value="right"
                          className="appearance-none w-[10px] h-[10px] rounded-full border-2 border-red-600 checked:bg-red-600 checked:border-red-600 checked:ring-2 checked:ring-offset-2 checked:ring-red-500"
                          checked={alignment === "left"}
                          onChange={() => setAlignment("left")}
                        />
                        <span className="ml-3 text-font15 font-normal text-textColor">
                          Left
                        </span>
                      </label>
                      <label className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name="alignment"
                          value="right"
                          className="appearance-none w-[10px] h-[10px] rounded-full border-2 border-red-600 checked:bg-red-600 checked:border-red-600 checked:ring-2 checked:ring-offset-2 checked:ring-red-500"
                          checked={alignment === "center"}
                          onChange={() => setAlignment("center")}
                        />
                        <span className="ml-3 text-font15 font-normal text-textColor">
                          Center
                        </span>
                      </label>
                    </div>
                  </div>
                  <SelectInput
                    option={serviceGroupOption}
                    label="Service Group"
                    placeholder="Select Service Group Type"
                    InputName="services_group"
                    errors={errors}
                    touched={true}
                    control={control}
                    // value={setSelectSearchValue}
                  />
                </div>
                <div className="w-full border-b border-lineColor">
                  <div className=" px-3 py-2 w-full">
                    <p className="text-font13 text-textColor mb-1 font-normal">
                      Home Page Image
                    </p>
                    <div className="flex items-center justify-start w-full gap-x-3 mb-1">
                      <button
                        type="button"
                        className="SmallBtn !w-auto"
                        onClick={homeImageHandler.handleUploadClick}
                      >
                        Upload image
                      </button>
                      <button
                        type="button"
                        className="SmallBtn !w-auto"
                        onClick={homeImageHandler.handleRemoveImage}
                      >
                        Remove image
                      </button>
                      <input
                        type="file"
                        accept="image/*"
                        ref={homeImageHandler.fileInputRef}
                        onChange={homeImageHandler.handleImageChange}
                        style={{ display: "none" }}
                      />
                    </div>
                    <p className="text-red-600 text-xs capitalize text-start">
                      image with 65x65 size (only JPD/PNG)
                    </p>
                  </div>

                  {homeImageHandler.preview && (
                    <div className="p-3 w-full">
                      <div className="w-full bg-grayColor border border-lineColor p-3 rounded-md">
                        <Image
                          src={homeImageHandler.preview}
                          width={250}
                          height={250}
                          alt="Uploaded preview"
                          className="max-h-[252px] max-w-[250px] w-full flex mx-auto object-contain"
                        />
                      </div>
                    </div>
                  )}
                </div>
                <div className="w-full border-b border-lineColor">
                  <div className=" px-3 py-2 w-full">
                    <p className="text-font13 text-textColor mb-1 font-normal">
                      Services Page Image
                    </p>
                    <div className="flex items-center justify-start w-full gap-x-3 mb-1">
                      <button
                        type="button"
                        className="SmallBtn !w-auto"
                        onClick={aboutImageHandler.handleUploadClick}
                      >
                        Upload image
                      </button>
                      <button
                        type="button"
                        className="SmallBtn !w-auto"
                        onClick={aboutImageHandler.handleRemoveImage}
                      >
                        Remove image
                      </button>
                      <input
                        type="file"
                        accept="image/*"
                        ref={aboutImageHandler.fileInputRef}
                        onChange={aboutImageHandler.handleImageChange}
                        style={{ display: "none" }}
                      />
                    </div>
                    <p className="text-red-600 text-xs capitalize text-start">
                      image with 1080x600 size (only JPD/PNG)
                    </p>
                  </div>

                  {aboutImageHandler.preview && (
                    <div className="p-3 w-full">
                      <div className="w-full bg-grayColor border border-lineColor p-3 rounded-md">
                        <Image
                          src={aboutImageHandler.preview}
                          width={250}
                          height={250}
                          alt="Uploaded preview"
                          className="max-h-[252px] max-w-[250px] w-full flex mx-auto object-contain"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="col-span-full md:col-span-9 h-full">
              <div className="h-full w-full border-t md:border-t-0  border-lineColor px-3 py-3">
                {/* <h5 className="text-font15 font-medium text-textColor mb-2">
                  A great description is unique and relatable.
                </h5> */}
                <TextEditor
                  editorName={"service_description"}
                  style="w-full h-auto"
                  errors={errors}
                  control={control as unknown as Control<FieldValues>}
                />
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Page;
