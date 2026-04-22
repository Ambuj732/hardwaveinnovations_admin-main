"use client";
import React, { forwardRef, useImperativeHandle } from "react";
import VerificationInput from "react-verification-input";
import InputError from "./InputError";
import { FieldErrors, FieldValues, Path } from "react-hook-form";

interface inputProps<T extends FieldValues> {
  label?: string;
  mandatory?: boolean;
  errors?: FieldErrors<T>;
  touched?: boolean;
  inputname: Path<T>;
  handleChange?: (otp: string) => void;
  passwordMode?: boolean;
}

export interface OtpVerificationRef {
  focus: () => void;
}

const OtpVerification = forwardRef<OtpVerificationRef, inputProps<FieldValues>>(({
  label,
  mandatory,
  errors,
  // touched,
  inputname,
  handleChange,
  passwordMode
}, ref) => {
  const inputRef = React.useRef<HTMLInputElement>(null);

  useImperativeHandle(ref, () => ({
    focus: () => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }
  }));

  return (
    <div className="w-full mb-4">
      <p className="text-font14 text-textColor mb-2 capitalize">
        {label}
        {mandatory && (
          <span className="text-redColor text-font14 ms-[2px]">*</span>
        )}
      </p>
      <VerificationInput
        ref={inputRef}
        classNames={{
          character: "character",
          characterInactive: "character--inactive",
          characterSelected: "character--selected",
          characterFilled: "character--filled",
        }}
        validChars="0-9"
        passwordMode={passwordMode}
        passwordChar="•"
        onChange={handleChange}
      />
      <InputError errors={errors ?? {}} inputname={inputname} />
    </div>
  );
});

OtpVerification.displayName = "OtpVerification";

export default OtpVerification;
