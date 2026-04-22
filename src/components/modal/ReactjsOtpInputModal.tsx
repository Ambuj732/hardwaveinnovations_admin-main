import React from "react";
import OtpInput from "react-otp-input";
const ReactjsOtpInputModal = ({
  otp,
  handleChange,
  maxlength = 6,
  type = "password",
}: {
  otp: string;
  handleChange: (otp: string) => void;
  maxlength?: number;
  type?: "password" | "number";
}) => {
  return (
    <>
      <OtpInput
        value={otp}
        onChange={handleChange}
        numInputs={maxlength}
        // separator={<span>-</span>}
        shouldAutoFocus={true}
        inputType={type}
        renderInput={(props) => <input {...props} />}
        inputStyle="rounded-md text-font24 text-textColor border bg-white border-grayBorder focus:outline-redColor flex justify-center items-center min-w-[40px] h-[40px] focus:outline-none focus:border-redColor focus:border-2"
        containerStyle="gap-2"
      />
    </>
  );
};

export default ReactjsOtpInputModal;
