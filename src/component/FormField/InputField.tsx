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
const InputField = ({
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
      <input
        type={type}
        name={InputName}
        placeholder={placeholder}
        disabled={disabled}
        className="border border-textColor bg-white px-3 h-[42px] rounded-[2px] outline-none w-full text-font14 placeholder:text-textColor/30"
      />
      {errors && touched && (
        <div className="text-redColor text-font13 mt-[2px]">{errors}</div>
      )}
    </div>
  );
};

export default InputField;
