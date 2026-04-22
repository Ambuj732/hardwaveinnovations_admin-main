"use client";
import loader from "@/img/Loading.gif";
import Image from "next/image";
const MainLoader = () => {
  return (
    <>
      <div className="absolute inset-0 flex items-center justify-center">
        <Image
          unoptimized={true}
          src={loader}
          width={0}
          height={0}
          alt=""
          className="max-w-[50px] w-full"
        />
      </div>
    </>
  );
};

export default MainLoader;
