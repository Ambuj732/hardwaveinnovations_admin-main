"use client";
import {
  createNewService,
  updateNewsService,
} from "@/apis/adminApis/master/AnnouncementApis";
import { AdminContext } from "@/context/AdminContext";
import loader from "@/img/btnLoader.gif";
import { yupResolver } from "@hookform/resolvers/yup";
import Image from "next/image";
import React, { useEffect } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";
import InputTable from "../../_AdminComponent/admin_forminputs/InputTable";
import dynamic from "next/dynamic";
import InputAdminLabel from "../../_AdminComponent/admin_forminputs/InputAdminLabel";

const TextEditor = dynamic(
  () => import("@/app/(admin)/_AdminComponent/TextEditor"),
  {
    ssr: false,
  }
);
interface NewsItem {
  an_title: string;
  an_link?: string;
  an_desc: string;
}

const newsSchema: yup.ObjectSchema<NewsItem> = yup.object().shape({
  an_title: yup.string().required("Title is required"),
  an_link: yup.string().optional(),
  an_desc: yup.string().required("Description is required"),
});

interface Props {
  bannerModel: boolean;
  setBannerModel: React.Dispatch<React.SetStateAction<boolean>>;
  newsItem: Record<string, string>;
  onSuccess?: () => void;
}
const AnnouncementModal = ({
  setBannerModel,
  bannerModel,
  newsItem,
  onSuccess,
}: Props) => {
  const { setAdminWalletChange } = AdminContext();
  const {
    setValue,
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } = useForm<any>({
    mode: "all",
    resolver: yupResolver(newsSchema),
  });

  const newsId = Number(newsItem?.an_id) || 0;

  const onsubmit: SubmitHandler<FieldValues> = async (data) => {
    const formData = new FormData();
    if (newsId > 0) {
      formData.append("an_id", newsId.toString());
    }
    formData.append("an_title", data.an_title);
    formData.append("an_link", data.an_link || "");
    formData.append("an_desc", data.an_desc);
    const response =
      newsId > 0
        ? await updateNewsService(formData)
        : await createNewService(formData);

    if (response?.status === "success") {
      toast.success(`News ${newsId > 0 ? "updated" : "created"} successfully`);
      reset();
      onSuccess?.();
      setBannerModel(false);
      setAdminWalletChange(new Date().toString());
    } else {
      toast.error(
        response?.message || `Couldn't ${newsId > 0 ? "update" : "create"} news`
      );
    }
  };

  useEffect(() => {
    if (newsId > 0) {
      setValue("an_title", newsItem?.an_title || "");
      setValue("an_link", newsItem?.an_link || "");
      setValue("an_desc", newsItem?.an_desc || "");
    } else {
      reset();
    }
  }, [newsItem, bannerModel]);

  return (
    <>
      {bannerModel && (
        <div className=" overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative  w-full max-w-[400px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md">
              <div className="px-3 py-3 w-full bg-grayColor rounded-t-md border-b border-lineColor ">
                <h5 className="text-textColor text-font16 font-semibold uppercase">
                  {newsId > 0 ? "Update Announcement" : "Add Announcement"}
                </h5>
              </div>
              <div className="p-3 md:p-5 w-full">
                <form onSubmit={handleSubmit(onsubmit)}>
                  <InputTable
                    type="text"
                    label="Title"
                    placeholder="Enter Title"
                    InputName="an_title"
                    errors={errors}
                    touched={true}
                    register={register}
                    mandatory
                  />
                  <InputTable
                    type="text"
                    label="Link"
                    placeholder="Enter Link"
                    InputName="an_link"
                    errors={errors}
                    touched={true}
                    register={register}
                  />
                  {/* <SelectInput
                    option={options}
                    label="Announcement Type"
                    placeholder="Select Announcement Type"
                    InputName="bannerType"
                  /> */}
                  {/* <TextArea
                    label="Description"
                    placeholder="Description here.."
                    rows={3}
                    InputName="an_desc"
                    errors={errors}
                    touched={true}
                    register={register}
                    mandatory
                  /> */}
                  <div className="w-full mb-4">
                    <InputAdminLabel inputLabel="Description" />
                    <TextEditor
                      editorName={"an_desc"}
                      style="w-full h-auto"
                      errors={errors}
                      control={control}
                    />
                  </div>

                  <div className="relative w-full justify-center flex gap-x-3">
                    <button
                      type="button"
                      className="redBtn"
                      onClick={() => {
                        setBannerModel(false);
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
                        ) : newsId > 0 ? (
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

export default AnnouncementModal;
