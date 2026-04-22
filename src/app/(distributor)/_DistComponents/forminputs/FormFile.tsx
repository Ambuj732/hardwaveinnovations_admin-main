import { Paperclip } from "lucide-react";
import React from "react";
import {
  FieldErrors,
  FieldValues,
  Path,
  UseFormRegister,
} from "react-hook-form";
import InputLable from "./InputLable";
import InputError from "./InputError";

interface Props<T extends FieldValues> {
  label: string;
  name: Path<T>;
  errors: FieldErrors<T>;
  register: UseFormRegister<T>;
  mandatory?: boolean;
  disabled?: boolean;
  uppercase?: boolean;
}

const FormFile = <T extends FieldValues>({
  label,
  register,
  name,
  errors,
  mandatory = false,
  disabled = false,
  uppercase = false,
}: Props<T>) => {
  return (
    <div className="w-full mb-2 relative ">
      <InputLable inputLable={label} mandatory={mandatory} />

      <input
        className={`form-control !h-[42px] placeholder:capitalize  placeholder:text-font13 ${
          errors[name]?.message
            ? "border !border-redColor focus:outline-none focus:ring-0"
            : "focus:outline-none focus:border-grayBorder focus:ring-0"
        } ${uppercase ? "uppercase" : ""} ${disabled && "cursor-not-allowed"} `}
        // className="inputClass relative pr-[30px]"
        id={label}
        type="file"
        {...register(name)}
        title="Choose a video please"
        accept=".jpg, .jpeg, .png"
      />

      <label htmlFor={label}>
        <Paperclip className=" absolute right-3 h-[20px] w-[20px]  rounded-sm p-1 top-[37px] bg-redColor text-white font-normal " />
      </label>

      <InputError errors={errors} inputname={name} />
    </div>
  );
};

export default FormFile;
