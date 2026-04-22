import { MdCheck } from "react-icons/md";
import {
  FieldErrors,
  FieldValues,
  Path,
  UseFormRegister,
} from "react-hook-form";
import InputError from "./InputError";
import InputLable from "./InputLable";
import ButtonLoader from "@/components/Buttons/ButtonLoader";

interface Props<T extends FieldValues> {
  label: string;
  name: Path<T>;
  placeholder?: string;
  register: UseFormRegister<T>;
  errors: FieldErrors<T>;
  mandatory?: boolean;
  className?: string;
  disabled?: boolean;
  btnName?: string;
  handleBtnClick?: () => void;
  isLoading?: boolean;
  isButton?: boolean;
  isLinked?: boolean;
}

const FormInputVerifyDt = <T extends FieldValues>({
  register,
  errors,
  name,
  placeholder,
  label,
  mandatory = false,
  className,
  disabled = false,
  isButton,
  btnName = "verify",
  handleBtnClick,
  isLoading,
  isLinked,
}: Props<T>) => {
  return (
    <div className={className}>
      <InputLable inputLable={label} mandatory={mandatory} />
      <div
        className={`flex items-center gap- border rounded-md  overflow-hidden ${
          errors[name]?.message ? "border-redColor" : "border-grayBorder"
        }`}
      >
        <input
          type="text"
          {...register(name)}
          className={`form-control placeholder:capitalize border-none ${
            disabled ? "bg-tableHover cursor-not-allowed" : " bg-white"
          }`}
          placeholder={placeholder || `enter ${label}`}
          disabled={disabled}
        />
        {!isButton && (
          <button
            type="button"
            className="btn-red rounded-md  whitespace-nowrap mx-2 uppercase min-w-[90px] text-font11 !min-h-[25px] "
            onClick={handleBtnClick}
            disabled={isLoading}
          >
            {isLoading ? <ButtonLoader /> : btnName}
          </button>
        )}
        {isLinked && (
          <div className="flex justify-center items-center !px-[7px] text-redColor !text-font12 !font-normal h-[2px] bg-gray-100">
            <MdCheck size={20} />
          </div>
        )}
      </div>
      <InputError errors={errors} inputname={name} />
    </div>
  );
};

export default FormInputVerifyDt;
