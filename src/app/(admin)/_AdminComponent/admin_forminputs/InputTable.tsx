"use client";
import InputError from "@/component/FormField/InputError";
import {
  FieldErrors,
  FieldValues,
  Path,
  UseFormRegister,
} from "react-hook-form";

const InputTable = <T extends FieldValues>({
  label,
  errors,
  touched,
  type,
  InputName,
  placeholder,
  mandatory,
  disabled,
  register,
  value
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
  value?: string;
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
        value={value}
        {...register(InputName)}
        className={`border ${
          errors?.[InputName]?.message ? "!border !border-red-500" : ""
        } border border-lineColor bg-transparent px-3 h-[40px] rounded-[4px] outline-none w-full text-font14 placeholder:text-textColor/30 focus:bg-lineColor/20 placeholder:capitalize disabled:bg-lineColor/30 disabled:cursor-not-allowed`}
      />
      {errors?.[InputName] && touched && (
        <InputError errors={errors} inputname={InputName} />
      )}
    </div>
  );
};

export default InputTable;
