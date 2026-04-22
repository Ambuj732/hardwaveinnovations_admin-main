"use client";

import InputError from "@/component/FormField/InputError";
import {
  FieldErrors,
  FieldValues,
  Path,
  UseFormRegister,
} from "react-hook-form";

const TextArea = <T extends FieldValues>({
  label,
  errors,
  touched,
  InputName,
  placeholder,
  mandatory,
  disabled,
  rows,
  register,
  ClassName,
}: {
  label?: string;
  errors?: FieldErrors<T>;
  touched?: boolean;
  InputName: Path<T>;
  placeholder?: string;
  disabled?: boolean;
  mandatory?: boolean;
  rows?: number;
  register: UseFormRegister<T>;
  ClassName?: string;
}) => {
  return (
    <div className={`w-full mb-4 ${ClassName}`}>
      <p className="text-font14 text-textColor mb-1 capitalize">
        {label}
        {mandatory && (
          <span className="text-redColor text-font14 ms-[2px]">*</span>
        )}
      </p>
      <textarea
        placeholder={placeholder}
        disabled={disabled}
        rows={rows}
        {...register(InputName)}
        className={`border ${
          errors?.[InputName]?.message ? "!border !border-red-500" : ""
        } ${
          disabled ? "bg-border cursor-not-allowed" : " bg-white"
        }  border-lineColor bg-transparent px-3 py-2 rounded-[4px] outline-none w-full text-font14 placeholder:text-textColor/30 focus:bg-lineColor/20`}
      />
      {errors && touched && (
        <InputError errors={errors} inputname={InputName} />
      )}
    </div>
  );
};

export default TextArea;
