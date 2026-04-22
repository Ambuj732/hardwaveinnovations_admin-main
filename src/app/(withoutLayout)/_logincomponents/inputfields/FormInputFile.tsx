"use client";
import InputError from "@/component/FormField/InputError";
import React from "react";
import {
  FieldErrors,
  FieldValues,
  Path,
  UseFormRegister,
} from "react-hook-form";

const FormInputFile = <T extends FieldValues>({
  label,
  errors,
  type,
  InputName,
  placeholder,
  mandatory,
  disabled,
  register,
  accept,
}: {
  label?: string;
  errors: FieldErrors<T>;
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
        type={type || "file"}
        placeholder={placeholder}
        disabled={disabled}
        {...register(InputName)}
        className={`inputFile border border-lineColor bg-transparent px-2 py-[6px] rounded-[4px] outline-none w-full text-font14 placeholder:text-textColor/30 focus:bg-lineColor/20 ${
          errors[InputName] ? "!border !border-red-500" : ""
        }`}
        accept={accept}
      />
      <InputError errors={errors} inputname={InputName} />
    </div>
  );
};

export default FormInputFile;
