"use client";
import InputError from "@/component/FormField/InputError";
import React from "react";
import {
  FieldErrors,
  FieldValues,
  Path,
  UseFormRegister,
} from "react-hook-form";

const InputFile = <T extends FieldValues>({
  label,
  errors,
  touched,
  type,
  InputName,
  placeholder,
  mandatory,
  disabled,
  register,
  accept,
}: {
  label?: string;
  errors?: FieldErrors<T>;
  touched?: boolean;
  type?: string;
  InputName: Path<T>;
  placeholder?: string;
  disabled?: boolean;
  mandatory?: boolean;
  register: UseFormRegister<T>;
  accept?: string;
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
        className=" inputFile border border-lineColor bg-transparent px-2 py-[6px] rounded-[4px] outline-none w-full text-font14 placeholder:text-textColor/30 focus:bg-lineColor/20"
        accept={accept}
      />
      {errors && touched && (
        <InputError errors={errors} inputname={InputName} />
      )}
    </div>
  );
};

export default InputFile;
