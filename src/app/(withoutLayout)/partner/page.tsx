"use client";
import { handleNewPartner } from "@/apis/authApis/LoginApis";
import BackToLogin from "@/component/Buttons/BackToLogin";
import InputNumber from "@/component/FormField/InputNumber";
import InputText from "@/component/FormField/InputText";
import LoginInfo from "@/component/LoginInfo";
import loader from "@/img/btnLoader.gif";
import logo from "@/img/logo.svg";
import { NewPartnerSchema } from "@/validation/schema/LoginSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";

type Inputs = yup.InferType<typeof NewPartnerSchema>;

const Page = () => {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(NewPartnerSchema),
  });

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("contact_number", data.contact_number);
    formData.append("shop_name", data.shop_name);
    formData.append("type", "BECOME A PARTNER");

    const response = await handleNewPartner(formData, "admin_web/web/contact/");

    if (response?.status === "success") {
      // toast.success(`${response?.message}`);
      router.push("/login");
    } else {
      toast.error(`${response?.message}`);
    }
  };

  useEffect(() => {
    const number = localStorage.getItem("number");
    if (number) {
      setValue("contact_number", number);
    }
  }, []);
  return (
    <div className="max-w-full relative w-full h-dvh mx-auto flex items-center justify-center overflow-auto account-logo1">
      <div className="container max-w-screen-2xl">
        <div className="w-full p-4">
          <div className="grid grid-cols-12 gap-x-4 h-full">
            <div className="md:col-span-7 lg:col-span-7 xl:col-span-8 col-span-full hidden md:block">
              <LoginInfo />
            </div>
            <div className="md:col-span-5 lg:col-span-5 xl:col-span-4 col-span-full">
              <div className="bg-grayColor w-full relative p-5 lg:p-10 h-full">
                <div className="w-full mt-0 xl:mt-3 mb-5 xl:mb-9">
                  <Image
                    src={logo}
                    width={0}
                    height={0}
                    alt="logo"
                    className="max-w-[250px] w-full"
                  />
                </div>

                <div className="w-full mb-4">
                  <h1 className="text-textColor text-font23 mb-3 font-bold uppercase">
                    To BECOME a partner
                  </h1>
                  <p className="text-textColor text-font15">
                    Fill out the form to join us and start your partnership
                    journey today.
                  </p>
                </div>
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="w-full mb-4 mt-6 relative">
                    {/* <InputField
                    type="text"
                    label="name"
                    placeholder="Enter your name"
                    InputName="name"
                    mandatory={true}
                  /> */}
                    <InputText
                      type="text"
                      label="name"
                      placeholder="Enter your name"
                      InputName="name"
                      register={register}
                      errors={errors}
                      mandatory={true}
                    />
                    {/* <InputField
                    type="email"
                    label="email"
                    placeholder="Enter your email"
                    InputName="email"
                  /> */}
                    <InputText
                      type="text"
                      label="email"
                      placeholder="Enter your email"
                      InputName="email"
                      register={register}
                      errors={errors}
                      mandatory={true}
                    />
                    {/* <InputField
                    type="number"
                    label="mobile number"
                    placeholder="Enter your mobile number"
                    InputName="mobile_number"
                  /> */}
                    <InputNumber
                      type="number"
                      label="mobile number"
                      placeholder="Enter your mobile number"
                      InputName="contact_number"
                      register={register}
                      errors={errors}
                      mandatory={true}
                    />
                    <InputText
                      type="text"
                      label="shop name"
                      placeholder="Enter your Shop Name"
                      InputName="shop_name"
                      register={register}
                      errors={errors}
                      mandatory={true}
                    />
                    <div className="w-full mb-7">
                      <button type="submit" className="submitBtn">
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
                            "Submit"
                          )}
                        </div>
                      </button>
                    </div>
                  </div>
                </form>
                <BackToLogin />
                <div className="relative xl:absolute xl:bottom-5 xl:left-0 w-full mt-5">
                  <p className="text-textColor text-font14 leading-[23px] text-center flex items-center mx-auto justify-center w-full max-w-[340px]">
                    © Copyright Hardwave Innovations Private Limited All Rights
                    Reserved.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
