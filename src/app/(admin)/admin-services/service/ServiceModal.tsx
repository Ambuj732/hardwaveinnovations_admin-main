"use client";
import { handleServicesUpdateModel } from "@/apis/adminApis/services/serviceApi";
import { AdminContext } from "@/context/AdminContext";
import loader from "@/img/btnLoader.gif";
import { yupResolver } from "@hookform/resolvers/yup";
import Image from "next/image";
import React, { useEffect } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";
import TextArea from "../../_AdminComponent/admin_forminputs/TextArea";
import AdminStaticValueShow from "../../_AdminComponent/AdminStaticValueShow";
import FormInputText from "../../_AdminComponent/admin_forminputs/FormInputText";

interface UpdateservicesProps {
  model: boolean;
  setModel: React.Dispatch<React.SetStateAction<boolean>>;
  serviceItem: Record<string, string>;
}

const serviceSchema = yup.object({
  service_name: yup.string().required("Service name is required"),
  description: yup.string().required("Description is required"),
});

type Inputs = yup.InferType<typeof serviceSchema>;

const ServiceModal = ({
  setModel,
  model,
  serviceItem,
}: UpdateservicesProps) => {
  const { setAdminWalletChange } = AdminContext();
  const {
    setValue,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(serviceSchema),
  });

  const serviceId = Number(serviceItem?.service_id) || 0;

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const formData = new FormData();
    formData.append("service_id", String(serviceId));
    formData.append("service_name", data.service_name);
    formData.append("description", data.description);

    const response = await handleServicesUpdateModel(formData);

    if (response?.status === "success") {
      toast.success("Service updated Successfully");
      reset();
      setModel(!model);
      setAdminWalletChange(String(new Date()));
    } else {
      toast.error(response?.message);
    }
  };

  useEffect(() => {
    setValue("service_name", serviceItem?.service_name);
    setValue("description", serviceItem?.description);
  }, [serviceItem, model]);
  
  return (
    <>
      {model && (
        <div className="overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative w-full max-w-[400px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md">
              <div className="px-3 py-3 w-full bg-grayColor rounded-t-md border-b border-lineColor ">
                <h5 className="text-textColor text-font16 font-semibold uppercase">
                  update Services
                </h5>
              </div>
              <div className="p-3 md:p-5 w-full">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <FormInputText
                    inputLable="Service Name"
                    inputname="service_name"
                    register={register}
                    errors={errors}
                    mandatory={true}
                    disabled
                  />
                  {/* <AdminStaticValueShow
                    label="Service Name"
                    value={serviceItem?.service_name}
                  /> */}
                  <TextArea
                    label="Description"
                    placeholder="Enter description"
                    rows={2}
                    InputName="description"
                    errors={errors}
                    touched={true}
                    register={register}
                    mandatory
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

export default ServiceModal;
