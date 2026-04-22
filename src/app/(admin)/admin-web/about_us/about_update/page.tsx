"use client";
import { handleAboutUsSubmit } from "@/apis/adminApis/web/AboutApis";
import InputTable from "@/app/(admin)/_AdminComponent/admin_forminputs/InputTable";
import Breadcrumb from "@/component/global/Breadcrumb";
import DeleteModel from "@/component/global/DeleteModel";
import MainLoader from "@/component/global/MainLoader";
import useAdminAllGetData from "@/hooks/AdminHooks/useAdminAllGetData";
import { yupResolver } from "@hookform/resolvers/yup";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { Control, FieldValues, SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";

// const TextEditor = dynamic(() => import("@/app/(admin)/_AdminComponent/TextEditor"), {
//   ssr: false,
//   loading: () => <div className="w-full h-32 bg-gray-100 animate-pulse rounded"></div>
// });

const TextEditor = dynamic(
  () => import("@/app/(admin)/_AdminComponent/TextEditor"),
  {
    ssr: false,
  }
);
interface AboutUsData extends Record<string, unknown> {
  results: Array<{
    about_title?: string;
    about_description?: string;
    home_page_image?: string;
    about_us_image?: string;
  }>;
}

const aboutUsSchema = yup.object({
  about_title: yup.string().required("About title is required"),
  about_description: yup.string().required("About Us is required"),
});

type AboutUsType = yup.InferType<typeof aboutUsSchema>;

function useImageHandler(initialValue: string | null = null) {
  const [image, setImage] = React.useState<File | string | null>(initialValue);
  const [preview, setPreview] = React.useState<string | null>(
    typeof initialValue === "string" ? initialValue : null
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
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

const Page = () => {
  const router = useRouter();
  const [deleteModel, setDeleteModel] = useState(false);
  const homeImageHandler = useImageHandler();
  const aboutImageHandler = useImageHandler();

  const {
    handleSubmit,
    register,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<AboutUsType>({
    mode: "all",
    resolver: yupResolver(aboutUsSchema),
  });

  const validateImageDimensions = (
    file: File,
    maxWidth: number,
    maxHeight: number
  ) => {
    return new Promise<{ valid: boolean; message?: string }>((resolve) => {
      // Check if we're in browser environment
      if (typeof window === "undefined") {
        resolve({ valid: true }); // Skip validation during SSR
        return;
      }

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

  const { allData, loading } = useAdminAllGetData<AboutUsData>({
    URL: "admin_web/aboutus/",
  });

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const fieldsToCheck = ["about_description"];
    for (const field of fieldsToCheck) {
      if (data[field] === "<p><br></p>") {
        const fieldName = field.replace(/_desc$/, "").replace(/_/g, " ");
        toast.error(`${fieldName} cannot be empty.`);
        return;
      }
    }

    if (!allData || !homeImageHandler.image) {
      if (homeImageHandler.image) {
        const { valid, message } = await validateImageDimensions(
          homeImageHandler.image as File,
          600,
          600
        );
        if (!valid) {
          toast.error(message || "home Image dimensions are not valid");
          return;
        }
      } else {
        toast.error("home Image is required");
        return;
      }
    }

    if (!allData || !aboutImageHandler.image) {
      if (aboutImageHandler.image) {
        const { valid, message } = await validateImageDimensions(
          aboutImageHandler.image as File,
          1080,
          600
        );
        if (!valid) {
          toast.error(message || "about Image dimensions are not valid");
          return;
        }
      } else {
        toast.error("about Image is required");
        return;
      }
    }

    const formData = new FormData();
    formData.append("about_title", data.about_title);
    formData.append("about_description", data.about_description);

    if (typeof homeImageHandler.image === "string") {
      formData.append("home_page_image_str", homeImageHandler.image);
    } else if (homeImageHandler.image) {
      formData.append("home_page_image", homeImageHandler.image);
    }
    if (typeof aboutImageHandler.image === "string") {
      formData.append("about_us_image_str", aboutImageHandler.image);
    } else if (aboutImageHandler.image) {
      formData.append("about_us_image", aboutImageHandler.image);
    }

    const result = await handleAboutUsSubmit(formData);
    if (result.status === "success") {
      toast.success(result.message);
      router.push("/admin-web/about_us");
    } else {
      toast.error(result.message);
    }
  };

  useEffect(() => {
    if (allData && allData.results && allData.results.length > 0) {
      const firstResult = allData.results[0];
      if (firstResult?.about_title) {
        setValue("about_title", firstResult.about_title);
      }
      if (firstResult?.about_description) {
        setValue("about_description", firstResult.about_description);
      }
      if (firstResult?.home_page_image) {
        homeImageHandler.setImage(firstResult.home_page_image);
        homeImageHandler.setPreview(firstResult.home_page_image);
      }
      if (firstResult?.about_us_image) {
        aboutImageHandler.setImage(firstResult.about_us_image);
        aboutImageHandler.setPreview(firstResult.about_us_image);
      }
    }
  }, [allData?.results?.[0]?.about_description]);

  if (loading) {
    return <MainLoader />;
  }

  return (
    <div className="w-full h-full">
      <DeleteModel setModel={setDeleteModel} model={deleteModel} />
      <form className="h-full w-full" onSubmit={handleSubmit(onSubmit)}>
        <Breadcrumb
          title="about us"
          firstLink="Web"
          secondLink="Home Page"
          mainLink="about us"
          submitBtn={true}
          cancel={true}
          OnCancel={() => router.push("../about_us")}
        />
        <div className="overflow-auto h-[calc(100%-59px)] shadow-inner horizontal-scroll relative">
          <div className="grid grid-cols-12 h-full">
            <div className="col-span-full md:col-span-3">
              <div className="h-full border-e border-lineColor  w-full">
                <div className="border-b border-lineColor px-3 pt-3 w-full">
                  <InputTable
                    type="text"
                    label="Add Title"
                    placeholder="Enter Title"
                    InputName="about_title"
                    errors={errors}
                    touched={true}
                    register={register}
                  />
                </div>
                <div className="w-full border-b border-lineColor">
                  <div className=" px-3 py-2 w-full">
                    <p className="text-font13 text-textColor mb-1 font-normal">
                      Home Page Image
                    </p>
                    <div className="flex items-center justify-start w-full gap-x-3">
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
                        // id="fileInput"
                        ref={homeImageHandler.fileInputRef}
                        onChange={homeImageHandler.handleImageChange}
                        accept="image/*"
                        style={{ display: "none" }}
                      />
                    </div>
                    {!homeImageHandler.preview && (
                      <p className="text-font12 text-err font-medium">
                        image with 600x600 size (only JPD/PNG)
                      </p>
                    )}
                  </div>
                  {homeImageHandler.preview && (
                    <div className="p-3 w-full">
                      <div className="w-full bg-grayColor border border-lineColor p-3 rounded-md">
                        <Image
                          src={homeImageHandler.preview}
                          width={250}
                          height={250}
                          alt="Home Uploaded preview"
                          className="max-h-[252px] max-w-[250px] w-full flex mx-auto object-contain"
                        />
                      </div>
                    </div>
                  )}
                </div>
                <div className="w-full border-b border-lineColor">
                  <div className=" px-3 py-2 w-full">
                    <p className="text-font13 text-textColor mb-1 font-normal">
                      About Us page Image
                    </p>
                    <div className="flex items-center justify-start w-full gap-x-3">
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
                    {!aboutImageHandler.preview && (
                      <p className="text-font12 text-err font-medium">
                        image with 600x600 size (only JPD/PNG)
                      </p>
                    )}
                  </div>
                  {aboutImageHandler.preview && (
                    <div className="p-3 w-full">
                      <div className="w-full bg-grayColor border border-lineColor p-3 rounded-md">
                        <Image
                          src={aboutImageHandler.preview}
                          width={250}
                          height={250}
                          alt="About Uploaded preview"
                          className="max-h-[252px] max-w-[250px] w-full flex mx-auto object-contain"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="col-span-full md:col-span-9 h-full">
              <div className="h-full w-full border-t md:border-t-0 border-lineColor px-3 py-3">
                <h2 className="text-font20 font-bold text-textColor mb-2 uppercase">
                  About us
                </h2>
                <TextEditor
                  editorName={"about_description"}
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
