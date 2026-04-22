"use client";
import React from "react";
interface inputProps {
  label?: string;
  errors?: string;
  touched?: boolean;
  type?: string;
  InputName?: string;
  placeholder?: string;
}
const RetailersInputButton = ({
  errors,
  touched,
  type,
  InputName,
  placeholder,
}: inputProps) => {
  return (
    <div className="w-full">
      <div className="flex items-center w-full border border-lineColor h-[38px] rounded-[4px] px-1">
        <input
          type={type}
          name={InputName}
          placeholder={placeholder}
          className="bg-transparent px-1 w-full outline-none  text-font14 placeholder:text-textColor/30 focus:bg-lineColor/20 placeholder:capitalize"
        />
        <button
          type="button"
          className="bg-redColor cursor-pointer px-2 py-1 rounded-[3px] w-full max-w-[70px] uppercase text-font13 text-white font-normal text-end flex items-center justify-center hover:bg-textColor transition-all duration-300 ease-in"
        >
          Resend
        </button>
      </div>

      {errors && touched && (
        <div className="text-redColor text-font13 mt-[2px]">{errors}</div>
      )}
    </div>
  );
};

export default RetailersInputButton;
