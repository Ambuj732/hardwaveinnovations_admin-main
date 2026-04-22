import React from "react";
import {
  FieldErrors,
  FieldValues,
  Path,
  UseFormRegister,
} from "react-hook-form";
import InputError from "./InputError";
import InputLable from "./InputLable";

const FormInputText = <T extends FieldValues>({
  inputLable,
  inputname,
  inputplaceholder,
  register,
  errors,
  disabled = false,
  mandatory = false,
}: {
  inputLable: string;
  inputname: Path<T>;
  inputplaceholder?: string;
  register: UseFormRegister<T>;
  errors: FieldErrors<T>;
  disabled?: boolean;
  mandatory: boolean;
}) => {
  return (
    <>
      <div className="w-full mb-4">
        <InputLable inputLable={inputLable} mandatory={mandatory} />

        <input
          disabled={disabled}
          type="text"
          placeholder={`${inputplaceholder || "enter " + inputLable}`}
          {...register(inputname)}
          className={`  text-[14px] leading-[24px] text-black font-normal border px-3 py-[7px] w-full  rounded-[2px]  focus:ring-0 focus:outline-none focus:border-line-borderblue placeholder:text-placeholder relative placeholder:capitalize ${
            errors[inputname] ? "!border !border-red-500" : "border-grayBorder"
          } ${disabled ? "bg-tableHover cursor-not-allowed" : " bg-white"}`}
        />

        <InputError errors={errors} inputname={inputname} />
      </div>
    </>
  );
};

export default FormInputText;
