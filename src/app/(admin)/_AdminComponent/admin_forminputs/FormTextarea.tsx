import React from "react";
import {
  FieldErrors,
  FieldValues,
  Path,
  UseFormRegister,
} from "react-hook-form";
import InputAdminLabel from "./InputAdminLabel";
import InputAdminError from "./InputAdminError";

const FormTextarea = <T extends FieldValues>({
  textAreaLable,
  textAreaname,
  textAreaplaceholder,
  register,
  errors,
  mandatory = false,
  disabled = false,
}: {
  textAreaLable: string;
  textAreaname: Path<T>;
  textAreaplaceholder?: string;
  register: UseFormRegister<T>;
  errors: FieldErrors<T>;
  mandatory?: boolean;
  disabled?: boolean;
}) => {
  return (
    <>
      <div className="w-full mb-2">
        <InputAdminLabel inputLabel={textAreaLable} mandatory={mandatory} />

        <textarea
          disabled={disabled}
          placeholder={`${textAreaplaceholder || "enter " + textAreaLable}`}
          {...register(textAreaname)}
          className={`form-control placeholder:capitalize ${errors[textAreaname] ? "!border !border-err" : ""
            } ${disabled ? "bg-tableHover cursor-not-allowed" : " bg-white"}`}
        />

        <InputAdminError errors={errors} inputname={textAreaname} />
      </div>
    </>
  );
};

export default FormTextarea;
