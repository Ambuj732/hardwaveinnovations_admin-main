import React from "react";
import InputLable from "./InputLable";
import InputError from "./InputError";
import {
  FieldErrors,
  FieldValues,
  Path,
  UseFormRegister,
} from "react-hook-form";

// Make the component generic with a type parameter `T`
const FormInputNumber = <T extends FieldValues>({
  inputLable,
  inputname,
  inputplaceholder,
  register,
  errors,
  mandatory,
  disabled,
}: {
  inputLable: string;
  inputname: Path<T>; // Updated to enforce correct key type Ensure `inputname` matches a key in the form data type
  inputplaceholder?: string;
  register: UseFormRegister<T>; // Use the generic type `T` here
  errors: FieldErrors<T>; // Errors are keyed by fields in `T`
  mandatory: boolean;
  disabled?: boolean;
}) => {
  return (
    <div className="w-full mb-4">
      <InputLable inputLable={inputLable} mandatory={mandatory} />

      <input
        type="number"
        placeholder={`${inputplaceholder || "enter " + inputLable}`}
        {...register(inputname)} // Cast `inputname` to string for compatibility
        className={`border-line-borderblue text-[14px] leading-[24px] text-textColor font-normal border px-3 py-[7px] w-full rounded-[2px]  focus:ring-0 focus:outline-none focus:border-line-borderblue placeholder:text-placeholder relative placeholder:capitalize ${
          errors[inputname]?.message ? "!border !border-red-500" : ""
        } ${disabled ? "bg-border cursor-not-allowed" : " bg-white"}`}
        disabled={disabled}
      />

      <InputError errors={errors} inputname={inputname} />
    </div>
  );
};

export default FormInputNumber;
// import React from "react";
// import InputLable from "./InputLable";
// import InputError from "./InputError";
// import { UseFormRegister } from "react-hook-form";

// const FormInputNumber = ({
//   inputLable,
//   inputname,
//   inputplaceholder,
//   register,
//   errors,
//   mandatory,
//   disabled,
// }: {
//   inputLable: string;
//   inputname: string;
//   inputplaceholder: string;
//   register: UseFormRegister<Inputs>;
//   errors: { [key: string]: { message: string } };
//   mandatory: boolean;
//   disabled?: boolean;
// }) => {
//   return (
//     <>
//       <div className="w-full mb-4">
//         <InputLable inputLable={inputLable} mandatory={mandatory} />

//         <input
//           type="number"
//           placeholder={`${inputplaceholder}`}
//           {...register(inputname)}
//           className={`form-control placeholder:capitalize ${
//             errors[inputname]?.message ? "!border border-red-500" : ""
//           } ${disabled ? "bg-tableHover cursor-not-allowed" : " bg-white"}`}
//         />

//         <InputError errors={errors} inputname={inputname} />
//       </div>
//     </>
//   );
// };

// export default FormInputNumber;
