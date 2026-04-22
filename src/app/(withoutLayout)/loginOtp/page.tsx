"use client";
import OtpVerification from "@/component/FormField/OtpVerification";
import LoginInfo from "@/component/LoginInfo";
import loader from "@/img/btnLoader.gif";
import logo from "@/img/logo.svg";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
const Page = () => {
  const [loading] = useState(false);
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
                    OTP has been sent to <strong>+91 9524568457</strong>.
                  </p>
                  <p className="text-textColor text-font15">
                    please do not shared with anyone.
                  </p>
                </div>
                <div className="w-full mb-4 mt-6">
                  <OtpVerification
                    label="Login Pin"
                    inputname="otp"
                    handleChange={(otp) => console.log(otp)}
                  />
                  <p className="text-textColor text-font15 font-semibold ">
                    If you don&apos;t receive the code!{" "}
                    <span className="text-redColor">01:10</span>
                  </p>
                  <div className="w-full mt-4 mb-7">
                    <button type="submit" className="submitBtn">
                      <div className="flex justify-center items-center">
                        {loading ? (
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
                  <div className="text-font15 font-semibold uppercase text-textColor text-center">
                    Back in to ?{" "}
                    <Link
                      href={"/login"}
                      className="text-redColor hover:text-textColor "
                    >
                      Log in
                    </Link>
                  </div>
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
