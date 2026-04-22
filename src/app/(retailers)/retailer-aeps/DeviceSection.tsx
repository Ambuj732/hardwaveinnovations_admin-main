"use client";
import Image from "next/image";
import React, { useState } from "react";
import mantraImg from "@/img/mantraImg.png";
import access from "@/img/access.png";
const DeviceSection = () => {
  const [mantra, setMantra] = useState("");
  return (
    <div>
      <p className="text-textColor text-font13 font-medium capitalize mb-2">
        Select a device to continue the process or Setup Device?
      </p>
      <div className="flex gap-x-2.5 items-center justify-start w-full mb-3">
        <button
          type="button"
          className={`px-3  uppercase rounded-[3px] !text-font13 font-medium cursor-pointer !py-[6px] ${
            mantra === "mantra"
              ? "bg-redColor text-white border border-redColor"
              : "bg-white text-textColor border border-lineColor"
          }`}
          onClick={() => setMantra("mantra")}
        >
          mantra
        </button>
        <button
          type="button"
          className={`px-3 border border-lineColor uppercase rounded-[3px] !text-font13 font-medium cursor-pointer !py-[6px] ${
            mantra === "access"
              ? "bg-redColor text-white border border-redColor"
              : "bg-white text-textColor border border-lineColor"
          }`}
          onClick={() => setMantra("access")}
        >
          access
        </button>
      </div>
      {mantra === "mantra" && (
        <div
          className={`max-w-[140px] w-full mb-3  shadow-lg flex items-center justify-center rounded-[3px] cursor-pointer ${
            mantra ? "border border-redColor" : "border border-lineColor"
          }`}
        >
          <Image
            src={mantraImg}
            width={0}
            height={0}
            alt=""
            className="object-cover max-w-[120px] w-full"
          />
        </div>
      )}
      {mantra === "access" && (
        <div
          className={`max-w-[140px] w-full mb-3  shadow-lg flex items-center justify-center rounded-[3px] cursor-pointer ${
            mantra ? "border border-redColor" : "border border-lineColor"
          }`}
        >
          <Image
            src={access}
            width={0}
            height={0}
            alt=""
            className="object-cover max-w-[120px] w-full"
          />
        </div>
      )}
    </div>
  );
};

export default DeviceSection;
