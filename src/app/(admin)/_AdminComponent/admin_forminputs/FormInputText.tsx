import React from "react";
import {
  FieldErrors,
  FieldValues,
  Path,
  UseFormRegister,
} from "react-hook-form";
import InputAdminError from "./InputAdminError";
import InputAdminLabel from "./InputAdminLabel";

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
        <InputAdminLabel inputLabel={inputLable} mandatory={mandatory} />

        <input
          disabled={disabled}
          type="text"
          placeholder={`${inputplaceholder || "enter " + inputLable}`}
          {...register(inputname)}
          className={`form-control placeholder:capitalize ${errors[inputname] ? "!border !border-redColor" : ""
            } ${uppercase ? "uppercase" : ""} ${disabled ? "bg-lineColor/30 cursor-not-allowed placeholder:!text-darkGray/80" : " bg-white"
            }`}
        />

        <InputAdminError errors={errors} inputname={inputname} />
      </div>
    </>
  );
};

export default FormInputText;
