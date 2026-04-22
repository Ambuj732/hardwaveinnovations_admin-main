import React from "react";
import { FieldErrors, FieldValues, Path } from "react-hook-form";

type InputErrorProps<T extends FieldValues> = {
  errors: FieldErrors<T>;
  inputname: Path<T>;
};

const InputAdminError = <T extends FieldValues>({
  errors,
  inputname,
}: InputErrorProps<T>) => {
  const errorMessage = errors?.[inputname]?.message;

  return errorMessage ? (
    <p className="text-lightRed text-font12 capitalize text-start">
      {String(errorMessage)}
    </p>
  ) : null;
};

export default InputAdminError;

// import React from "react";

// const InputError = ({
//   errors,
//   inputname,
// }: {
//   errors: { [key: string]: { message: string } };
//   inputname: string;
// }) => {
//   return (
//     <>
//       {" "}
//       {errors[inputname] && (
//         <p className="text-red-600 text-xs capitalize text-start">
//           {errors[inputname]?.message}
//         </p>
//       )}
//     </>
//   );
// };

// export default InputError;
