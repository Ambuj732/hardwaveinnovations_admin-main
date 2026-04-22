"use client";
import React from "react";
import {
  FieldErrors,
  FieldValues,
  Path,
  UseFormRegister,
} from "react-hook-form";
import InputError from "./InputError";

const InputNumber = <T extends FieldValues>({
  label,
  errors,
  type,
  InputName,
  placeholder,
  mandatory,
  disabled,
  register,
}: {
  label?: string;
  errors: FieldErrors<T>;
  type?: string;
  InputName: Path<T>;
  placeholder?: string;
  disabled?: boolean;
  mandatory?: boolean;
  register: UseFormRegister<T>;
}) => {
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
        placeholder={placeholder}
        disabled={disabled}
        {...register(InputName)}
        onInput={(e) => {
          e.currentTarget.value = e.currentTarget.value.replace(/[^0-9]/g, "");
        }}
        className={`border border-textColor ${
          errors[InputName]?.message ? "!border !border-redColor" : ""
        } ${
          disabled ? "bg-border cursor-not-allowed" : " bg-white"
        } bg-white px-3 h-[42px] rounded-[2px] outline-none w-full text-font14 placeholder:text-textColor/30`}
      />
      <InputError errors={errors} inputname={InputName} />
    </div>
  );
};

export default InputNumber;
