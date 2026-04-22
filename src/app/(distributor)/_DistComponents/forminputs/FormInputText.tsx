import React from "react";
import {
  FieldErrors,
  FieldValues,
  Path,
  UseFormRegister,
} from "react-hook-form";
import InputLable from "./InputLable";
import InputError from "./InputError";

const FormInputText = <T extends FieldValues>({
  inputLable,
  inputname,
  inputplaceholder,
  register,
  errors,
  disabled = false,
  mandatory = false,
  uppercase = false,
}: {
  inputLable: string;
  inputname: Path<T>;
  inputplaceholder?: string;
  register: UseFormRegister<T>;
  errors: FieldErrors<T>;
  disabled?: boolean;
  mandatory: boolean;
  uppercase?: boolean;
}) => {
  return (
    <>
      <div className="w-full mb-2">
        <InputLable inputLable={inputLable} mandatory={mandatory} />

        <input
          disabled={disabled}
          type="text"
          placeholder={`${inputplaceholder || "enter " + inputLable}`}
          {...register(inputname)}
          className={`form-control placeholder:capitalize ${
            errors[inputname] ? "!border !border-redColor" : ""
          } ${uppercase ? "uppercase" : ""} ${
            disabled ? "bg-border cursor-not-allowed" : " bg-white"
          }`}
        />

        <InputError errors={errors} inputname={inputname} />
      </div>
    </>
  );
};

export default FormInputText;
