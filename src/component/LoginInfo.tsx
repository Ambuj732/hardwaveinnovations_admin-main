import Image from "next/image";
import Link from "next/link";
import React from "react";
import loginImg from "@/img/login.svg";
import googlePay from "@/img/google-pay.png";
const LoginInfo = () => {
  return (
    <div className=" w-full h-full">
      <div className="bg-grayColor w-full relative mb-3 xl:mb-4 pb-3 xl:pb-6 mx-auto flex items-center justify-center ">
        <Image
          src={loginImg}
          width={0}
          height={0}
          alt=""
          className=" w-full text-center"
        />
      </div>
      <div className="bg-grayColor w-full relative p-4 xl:p-5">
        <h2 className="text-textColor text-font23 leading-[30px] mb-3 font-bold text-center uppercase">
          Download Hardwave Partner Application
        </h2>
        <Link href={"/"}>
          <Image
            src={googlePay}
            width={0}
            height={0}
            alt=""
            className="max-w-[130px] w-full mx-auto"
          />
        </Link>

        <p className="text-textColor text-font14 leading-[23px] font-semibold uppercase text-center mt-3">
          Do not share login otp or password with anyone. <br /> Hardwave
          employee will never ask you these details.
        </p>
      </div>
    </div>
  );
};

export default LoginInfo;
