"use client";
import { handleOtp, handleResetOtp } from "@/apis/authApis/LoginApis";
import BackToLogin from "@/component/Buttons/BackToLogin";
import OtpVerification, {
  OtpVerificationRef,
} from "@/component/FormField/OtpVerification";
import LoginInfo from "@/component/LoginInfo";
import loader from "@/img/btnLoader.gif";
import logo from "@/img/logo.svg";
import { verifyOtpSchema } from "@/validation/schema/LoginSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useLocalStorage } from "usehooks-ts";

interface FormInputs {
  code: string;
}

type Inputs = FormInputs;

const Page = () => {
  const [number] = useLocalStorage("number", "");
  const router = useRouter();
  const otpRef = useRef<OtpVerificationRef>(null);

  const {
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      code: "",
    },
    resolver: yupResolver(verifyOtpSchema),
  });

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const forgotPassword = localStorage.getItem("forgotPassword");

    const formData = new FormData();
    formData.append("contact_no", `${number}`);
    formData.append("code", data.code);
    if (forgotPassword === "true") {
      formData.append("is_forgot", "true");
    }
    const response = await handleOtp(formData);

    if (response?.status === "success") {
      if (response?.data?.is_forgot_password) {
        localStorage.setItem("isotp", "true");
        localStorage.removeItem("forgotPassword");
        router.push("/otp");
      }
      if (!response?.data?.is_generated) {
        localStorage.removeItem("number");
        localStorage.setItem("isotp", "true");
        localStorage.removeItem("forgotPassword");
        router.push("/otp");
      }
    } else {
      toast.error(`${response?.message}`);
    }
  };

  const handleResetCode = async () => {
    const isForgotPassword = localStorage.getItem("forgotPassword");
    const response = await handleResetOtp({
      isForgotPassword: isForgotPassword === "true",
    });
    if (response?.status === "success") {
      toast.success(`${response?.message}`);
    } else {
      toast.error(`${response?.message}`);
    }
  };

  // Focus on OTP input when page loads
  useEffect(() => {
    if (otpRef.current) {
      otpRef.current.focus();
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
              <div className="bg-grayColor w-full relative p-6 xl:p-10 h-full">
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
                    Get Your Code
                  </h1>
                  <p className="text-textColor text-font15">
                    OTP has been sent to <strong>+91 {number}</strong>.
                  </p>
                  <p className="text-textColor text-font15">
                    please do not shared with anyone.
                  </p>
                </div>
                <form onSubmit={handleSubmit(onSubmit)}>
                  <>
                    <div className="w-full mb-4 mt-6">
                      <OtpVerification
                        ref={otpRef}
                        label="Enter One-Time Password (OTP)"
                        handleChange={(otp) => {
                          setValue("code", otp);
                        }}
                        errors={errors}
                        inputname={"code"}
                        passwordMode={false}
                      />
                      <p className="text-textColor text-font15 font-semibold ">
                        If you don&apos;t receive the code!{" "}
                        <span className="text-redColor">01:10</span>
                      </p>
                      <button
                        type="button"
                        disabled={isSubmitting}
                        className="text-redColor hover:text-redColor ml-1 cursor-pointer"
                        onClick={handleResetCode}
                      >
                        Resend
                      </button>
                      <div className="w-full mt-4 mb-7">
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
                      <BackToLogin />
                    </div>
                  </>
                </form>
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
