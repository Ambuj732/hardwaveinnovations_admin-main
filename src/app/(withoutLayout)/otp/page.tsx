"use client";
import {
  handleClearCookies,
  handleLoginAccount,
  handleLoginAccountToken,
} from "@/apis/authApis/LoginApis";
import BackToLogin from "@/component/Buttons/BackToLogin";
import OtpVerification, {
  OtpVerificationRef,
} from "@/component/FormField/OtpVerification";
import LoginInfo from "@/component/LoginInfo";
import loader from "@/img/btnLoader.gif";
import logo from "@/img/logo.svg";
import { otpSchema } from "@/validation/schema/LoginSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useReadLocalStorage } from "usehooks-ts";

interface FormInputs {
  login_pin: string;
  confirm_login_pin?: string;
}

type Inputs = FormInputs;

const Page = () => {
  const router = useRouter();
  const otpRef = useRef<OtpVerificationRef>(null);

  const isForgotPassword: string | null = useReadLocalStorage("forgotPassword");
  const isOtp = useReadLocalStorage("isotp");

  const {
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
    // trigger,
    setError,
    watch,
  } = useForm({
    resolver: yupResolver(otpSchema),
    mode: "onChange",
    defaultValues: {
      login_pin: "",
      confirm_login_pin: "",
    },
    context: { forgotPassword: isForgotPassword, isOtp },
  });

  const { login_pin, confirm_login_pin } = watch();

  // Focus on OTP input when page loads
  useEffect(() => {
    if (otpRef.current) {
      otpRef.current.focus();
    }
  }, []);

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const formData = new FormData();
    formData.append("login_pin", data.login_pin);
    formData.append("contact_no", `${localStorage.getItem("number")}`);
    if (isForgotPassword || isOtp) {
      formData.append("is_forgot", "true");
    }

    if (login_pin !== confirm_login_pin && isOtp) {
      setError("confirm_login_pin", {
        message: "Confirm login pin must match login pin",
      });
      return;
    }

    const response = isOtp
      ? await handleLoginAccountToken(
          formData,
          "admin_hub/auth/user-authenticate/"
        )
      : await handleLoginAccount(formData, "admin_hub/auth/user-login/");
    if (response?.st === "isforgot") {
      localStorage.clear();
      toast.success(response?.msg);
      router.push("/login");
    }
    // else {
    //   if (response?.st === "iskyc") {
    //     toast.success(`${response?.msg}`);
    //     router.push("/kyc-verification");
    //   }
    else {
      if (response?.status === "success") {
        localStorage.removeItem("forgotPassword");
        localStorage.removeItem("isotp");
        localStorage.removeItem("number");
        // toast.success(`${response?.message}`);

        const role = response?.user_role;
        if (role === "RETAILER") router.push("/retailer-dashboard");
        if (role === "DISTRIBUTOR") router.push("/distributor-dashboard");
        if (role === "ADMIN") router.push("/");
      } else {
        toast.error(`${response?.message || response?.msg}`);
      }
      // }
    }
    // if (response?.st === "isforgot") {
    //   localStorage.clear();
    //   router.push("/login");
    // } else {
    //   if (response?.status === "success") {
    //     localStorage.removeItem("forgotPassword");
    //     localStorage.removeItem("isotp");
    //     localStorage.removeItem("number");

    //     const role = response?.user_role;
    //     if (role === "RETAILER") router.push("/retailer-dashboard");
    //     if (role === "DISTRIBUTOR") router.push("/distributor-dashboard");
    //     if (role === "ADMIN") router.push("/admin-home");
    //     toast.success(`${response?.message || response?.msg}`);
    //   } else {
    //     toast.error(`${response?.message || response?.msg}`);
    //   }
    // }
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
                    Let&apos;s get started
                  </h1>
                  <p className="text-textColor text-font15">
                    {isForgotPassword || isOtp
                      ? " Create a new login pin"
                      : "Kindly enter your secure PIN to proceed to the dashboard."}
                  </p>
                </div>
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="w-full mb-4 mt-6">
                    <OtpVerification
                      ref={otpRef}
                      label={
                        isForgotPassword || isOtp
                          ? "New login pin"
                          : "Login pin"
                      }
                      inputname="login_pin"
                      handleChange={(otp) => {
                        setValue("login_pin", otp);
                      }}
                      errors={errors}
                      passwordMode={true}
                    />

                    {(Boolean(isForgotPassword) || Boolean(isOtp)) && (
                      <>
                        <OtpVerification
                          label="Confirm login pin"
                          handleChange={(otp) => {
                            setValue("confirm_login_pin", otp);
                          }}
                          errors={errors}
                          inputname="confirm_login_pin"
                          passwordMode={true}
                        />
                      </>
                    )}
                    {!isOtp && !isForgotPassword && (
                      <>
                        <div
                          // href={"/forgot"}
                          className="text-textColor text-font15 font-semibold flex w-full relative hover:text-redColor cursor-pointer"
                          onClick={async () => {
                            await handleClearCookies();
                            router.push("/forgot");
                            localStorage.setItem("forgotPassword", "true");
                          }}
                        >
                          Forgot Pin?
                        </div>
                      </>
                    )}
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
