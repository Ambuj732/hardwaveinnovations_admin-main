import React from "react";
import {
  FieldErrors,
  FieldValues,
  Path,
  UseFormRegister,
} from "react-hook-form";
import InputError from "./InputError";
import InputLable from "./InputLable";

const FormNumber = <T extends FieldValues>({
  inputLable,
  inputname,
  inputplaceholder,
  register,
  errors,
  mandatory = false,
  disabled = false,
}: {
  inputLable: string;
  inputname: Path<T>;
  inputplaceholder?: string;
  register: UseFormRegister<T>;
  errors: FieldErrors<T>;
  disabled?: boolean;
  mandatory?: boolean;
}) => {
  const handleWheel = (event: React.WheelEvent<HTMLInputElement>) => {
    event?.currentTarget?.blur();
  };
  return (
    <>
      <div className="w-full mb-2">
        <InputLable inputLable={inputLable} mandatory={mandatory} />
        <input
          disabled={disabled}
          type="number"
          placeholder={`${inputplaceholder || "enter " + inputLable}`}
          {...register(inputname)}
          className={`form-control placeholder:capitalize ${
            errors[inputname] ? "!border !border-redColor" : ""
          } ${disabled ? "bg-tableHover cursor-not-allowed" : " bg-white"}`}
          onWheel={handleWheel}
        />

        <InputError errors={errors} inputname={inputname} />
      </div>
    </>
  );
};

export default FormNumber;
