import ModalWrapper from "@/components/modal/ModalWrapper";
import { useFormContext } from "react-hook-form";
import { useEffect, useState } from "react";
// import OtpComponent from "@/components/OtpComponent";
import ReactjsOtpInputModal from "@/components/modal/ReactjsOtpInputModal";

interface Props {
  toggle: boolean;
  setToggle: React.Dispatch<React.SetStateAction<boolean>>;
  setValueKey: string;
  maxlength?: number;
  handleResendOtp: () => void;
  handelSubmitOtp: () => void;
  isSubmitting?: boolean;
}

const VerifyNewOnboardingOtpModal = ({
  toggle,
  setToggle,
  setValueKey = "otp",
  maxlength,
  handleResendOtp,
  handelSubmitOtp,
  isSubmitting,
}: Props) => {
  const {
    formState: { errors },
    watch,
    setValue,
  } = useFormContext();
  const { otp } = watch();
  const otpValue = watch(setValueKey);

  // State for resend OTP button
  const [resendDisabled, setResendDisabled] = useState<boolean>(true); // Disable resend button initially
  const [countdown, setCountdown] = useState<number>(60); // 60-second countdown

  // Countdown timer for resend OTP button
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (resendDisabled && countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (countdown === 0) {
      setResendDisabled(false); // Enable the resend button after 60 seconds
    }
    return () => clearInterval(timer); // Cleanup timer on unmount
  }, [resendDisabled, countdown]);

  // Reset countdown and resend button state when modal opens
  useEffect(() => {
    if (toggle) {
      setCountdown(60); // Reset countdown to 60 seconds
      setResendDisabled(true); // Re-disable the resend button
    }
  }, [toggle]);

  return (
    <>
      <ModalWrapper
        className={"max-w-[400px]"}
        model={toggle}
        modeltitle="OTP Verification"
      >
        <div className="p-3 lg:p-5 flex justify-center items-start flex-col space-y-2 text-start ">
          {/* <h1 className="text-fontSize16 font-semibold text-start">
            OTP Verification
          </h1> */}
          <span className="text-font14">
            We have sent you a code in your phone number
          </span>

          {/* <OtpComponent
            handleEnterOtp={(value) => setValue(setValueKey, value)}
            value={otp}
            type="password"
            maxlength={maxlength}
          /> */}
          <ReactjsOtpInputModal
            otp={otpValue || otp}
            handleChange={(otp) => {
              setValue(setValueKey, otp);
            }}
            maxlength={maxlength}
            type="password"
          />
          {errors && (
            <span className="text-err">{errors?.otp?.message as string}</span>
          )}

          <p className="text-font14 font-bold">
            If you don&apos;t receive the code!{" "}
            <button
              type="button"
              className={`text-redColor underline ${resendDisabled
                ? "opacity-50 cursor-not-allowed text-font14"
                : ""
                }`}
              onClick={() => {
                setValue(`${setValueKey}`, "");
                setCountdown(60);
                setResendDisabled(true);
                handleResendOtp();
              }}
              disabled={resendDisabled}
            >
              Resend {resendDisabled && `(${countdown})`}
            </button>
          </p>

          <div className="flex justify-center items-center gap-4 w-full">
            <button
              className="btn-red"
              onClick={() => {
                setValue(`${setValueKey}`, "");
                setToggle(false);
              }}
              type="button"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              className="btn-red"
              type="button"
              disabled={isSubmitting}
              onClick={handelSubmitOtp}
            >
              {isSubmitting ? "Loading..." : "Verify OTP"}
            </button>
          </div>
        </div>
      </ModalWrapper>
    </>
  );
};

export default VerifyNewOnboardingOtpModal;
