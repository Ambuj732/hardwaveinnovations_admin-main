import InputAdminError from "@/app/(admin)/_AdminComponent/admin_forminputs/InputAdminError";
import InputAdminLabel from "@/app/(admin)/_AdminComponent/admin_forminputs/InputAdminLabel";
import InputLable from "@/app/(distributor)/_DistComponents/forminputs/InputLable";
import React from "react";
import {
  FieldErrors,
  FieldValues,
  Path,
  UseFormRegister,
} from "react-hook-form";
import { BiInfoCircle } from "react-icons/bi";
import { MdCheck } from "react-icons/md";

const InputButton = <T extends FieldValues>({
  inputLable,
  inputname,
  inputplaceholder,
  btnname,
  btnclick,
  register,
  errors,
  mandatory,
  type,
  loading,
  disabled,
  btnremove,
  isLinked,
  panLinkedMessage,
  isInfo,
  handelInfo,
  uppercase = false,
}: {
  inputLable: string;
  inputname: Path<T>;
  inputplaceholder: string;
  btnclick: () => void;
  register: UseFormRegister<T>;
  errors: FieldErrors<T>;
  mandatory: boolean;
  btnname: string;
  type: string;
  loading: boolean;
  disabled: boolean;
  btnremove: boolean;
  isLinked?: boolean;
  panLinkedMessage?: string;
  isInfo?: boolean;
  handelInfo?: () => void;
  uppercase?: boolean;
}) => {
  return (
    <>
      <div className="w-full mb-4">
        <div className="wfull flex items-center justify-between">
          <InputAdminLabel inputLabel={inputLable} mandatory={mandatory} />
          {isInfo && (
            <div onClick={handelInfo}>
              <BiInfoCircle className="text-redColor size-5" />
            </div>
          )}
        </div>
        <div className="flex items-center relative">
          <input
            type={type}
            disabled={disabled}
            placeholder={`${inputplaceholder}`}
            {...register(inputname)}
            className={`form-control placeholder:capitalize ${uppercase ? "uppercase" : ""
              } ${disabled ? "bg-lineColor/30 cursor-not-allowed placeholder:!text-darkGray/80" : " bg-white"
              } ${errors?.[inputname]?.message ? "!border-err" : ""}`}
          />
          {!disabled && btnremove && (
            <button
              type="button"
              className="button !rounded !absolute right-1 !py-[6px] !px-[7px] !text-font12 !font-normal"
              onClick={btnclick}
            >
              {loading ? "loading..." : btnname}
            </button>
          )}
          {!btnremove && (
            <div className="!rounded !absolute right-1 !py-[6px] !px-[7px] text-redColor !text-font12 !font-normal">
              <MdCheck size={20} />
            </div>
          )}
        </div>
        <InputAdminError errors={errors} inputname={inputname} />

        {isLinked && (
          <p className="text-redColor text-xs capitalize text-start">
            aadhaar number is not linked with pan card
          </p>
        )}

        {panLinkedMessage && (
          <p className="text-greenColor text-xs capitalize text-start">
            {panLinkedMessage}
          </p>
        )}
      </div>
    </>
  );
};

export default InputButton;
