"use client";
import logo from "@/img/logo.svg";
import loader from "@/img/btnLoader.gif";
import Image from "next/image";
import LoginInfo from "@/component/LoginInfo";
import { SubmitHandler, useForm } from "react-hook-form";
import { loginSchema } from "@/validation/schema/LoginSchema";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import InputNumber from "@/component/FormField/InputNumber";
import { handleLogin } from "@/apis/authApis/LoginApis";

type Inputs = yup.InferType<typeof loginSchema>;

const Page = () => {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(loginSchema),
  });

  const onSubmit: SubmitHandler<Inputs> = async (data: Inputs) => {
    const formData = new FormData();
    formData.append("contact_no", data.contact_no);

    const response = await handleLogin(
      formData,
      "admin_hub/auth/verify-contact/"
    );

    if (response?.status === "success") {
      localStorage.setItem("number", `${data.contact_no}`);
      if (response?.data?.is_registered) {
        if (response?.data?.is_generated) {
          router.push("/otp");
        } else {
          router.push("/verifyotp");
        }
      } else {
        router.push("/partner");
      }
    } else {
      toast.error(`${response?.message}`);
    }
  };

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
                <div className="w-full lg:mt-7 xl:mt-10 mb-5 xl:mb-9">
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
                    Welcome Back!
                  </h1>
                  <p className="text-textColor text-font15">
                    It&apos;s nice to see you again!
                  </p>
                  <p className="text-textColor text-font15">
                    Log in to continue to your account.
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
                    />
                    <div className="w-full">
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
