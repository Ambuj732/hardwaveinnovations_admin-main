"use client";
import logo from "@/img/logo.svg";
import loader from "@/img/btnLoader.gif";
import Image from "next/image";
import LoginInfo from "@/component/LoginInfo";
import { useEffect } from "react";
import { useLocalStorage } from "usehooks-ts";
import { useRouter } from "next/navigation";
import { SubmitHandler, useForm } from "react-hook-form";
import * as yup from "yup";
import { verfiNumberSchema } from "@/validation/schema/LoginSchema";
import toast from "react-hot-toast";
import { yupResolver } from "@hookform/resolvers/yup";
import InputNumber from "@/component/FormField/InputNumber";
import BackToLogin from "@/component/Buttons/BackToLogin";
import { handleContactNumber } from "@/apis/authApis/LoginApis";

type Inputs = yup.InferType<typeof verfiNumberSchema>;

const Page = () => {
  const router = useRouter();
  const [number] = useLocalStorage("number", "");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(verfiNumberSchema),
  });

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const formData = new FormData();
    formData.append("contact_no", data.contact_no);
    formData.append("is_forgot", "true");

    const response = await handleContactNumber(formData);

    if (response?.st === true) {
      // toast.success(`${response?.msg}`);
      localStorage.setItem("number", `${data.contact_no}`);
      router.push("/verifyotp");
    } else if (response?.st === "isGenerated") {
      // toast.success(`${response?.msg}`);
      router.push("/login");
      return;
    } else if (response?.st === "isForgot") {
      // toast.success(`${response?.msg}`);
      router.push("/verifyotp");
    } else if (response?.st === "fail") {
      toast.error(`${response?.msg?.message}`);
    } else {
      toast.error(`${response?.msg}`);
    }
  };

  useEffect(() => {
    if (number) {
      setValue("contact_no", number);
    }
  }, [number]);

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
                <div className="w-full lg:mt-3 xl:mt-10 mb-5 xl:mb-9">
                  <Image
                    src={logo}
                    width={0}
                    height={0}
                    alt="logo"
                    className="max-w-[250px] w-full"
                  />
                </div>

                <div className="w-full mb-4">
                  <h1 className="text-textColor text-font30 mb-3 font-bold uppercase">
                    forgot login pin
                  </h1>
                  <p className="text-textColor text-font15">
                    Please enter your mobile number to reset your password.
                  </p>
                </div>
                <div className="w-full mb-4 mt-6">
                  <form onSubmit={handleSubmit(onSubmit)}>
                    <InputNumber
                      type="number"
                      label="Phone Number"
                      placeholder="Enter your mobile number"
                      InputName="contact_no"
                      register={register}
                      errors={errors}
                      mandatory={true}
                      disabled={true}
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
                  </form>

                  <BackToLogin />
                </div>
                <div className="lg:absolute bottom-5 left-0 w-full mt-5">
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
