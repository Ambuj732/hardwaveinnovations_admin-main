"use client";
import React from "react";
interface inputProps {
  label?: string;
  errors?: string;
  touched?: boolean;
  type?: string;
  InputName?: string;
  placeholder?: string;
  disabled?: boolean;
  mandatory?: boolean;
}
const InputButton = ({
  label,
  errors,
  touched,
  type,
  InputName,
  placeholder,
  mandatory,
  disabled,
}: inputProps) => {
  return (
    <div className="w-full mb-4">
      <p className="text-font14 text-textColor mb-1 capitalize">
        {label}
        {mandatory && (
          <span className="text-redColor text-font14 ms-[2px]">*</span>
        )}
      </p>
      <div className="flex items-center w-full border border-lineColor h-[40px] rounded-[4px] px-2">
        <input
          type={type}
          name={InputName}
          placeholder={placeholder}
          disabled={disabled}
          className="bg-transparent ps-1 pe-3 w-full outline-none  text-font14 placeholder:text-textColor/30 focus:bg-lineColor/20 placeholder:capitalize"
        />
        <button
          type="button"
          className="bg-redColor px-3 py-1 rounded-[3px] w-full max-w-[82px] uppercase text-font13 text-white font-normal text-end flex items-center justify-end hover:bg-textColor transition-all duration-300 ease-in"
        >
          get otp
        </button>
      </div>

      {errors && touched && (
        <div className="text-redColor text-font13 mt-[2px]">{errors}</div>
      )}
    </div>
  );
};

export default InputButton;
