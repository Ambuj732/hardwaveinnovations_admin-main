"use client";
import React from "react";
import { PiDeviceMobileCameraFill } from "react-icons/pi";
interface inputIconProps {
  label?: string;
  errors?: string;
  touched?: boolean;
  type?: string;
  InputName?: string;
  placeholder?: string;
  disabled?: boolean;
  mandatory?: boolean;
}
const InputIcon = ({
  label,
  errors,
  touched,
  type,
  InputName,
  placeholder,
  mandatory,
  disabled,
}: inputIconProps) => {
  return (
    <div className="relative">
      <p className="text-font14 text-textColor mb-1 capitalize">
        {label}
        {mandatory && (
          <span className="text-redColor text-font14 ms-[2px]">*</span>
        )}
      </p>
      <div className="flex items-center w-full border border-lineColor px-1 py-1 gap-x-1.5 rounded-[3px]">
        <div className="max-w-[29px] w-full h-[29px] bg-redColor flex items-center justify-center rounded-full">
          <PiDeviceMobileCameraFill className="text-white size-5" />
        </div>
        <input
          type={type}
          name={InputName}
          placeholder={placeholder}
          disabled={disabled}
          className=" inputFile  bg-transparent px-1  outline-none w-full text-font14 placeholder:text-textColor/30 placeholder:capitalize"
        />
      </div>
      {errors && touched && (
        <div className="text-redColor text-font13 mt-[2px]">{errors}</div>
      )}
    </div>
  );
};

export default InputIcon;
