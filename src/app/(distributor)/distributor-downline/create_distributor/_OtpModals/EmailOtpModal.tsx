import {
  handleVerifyEmailOtp,
  handleVerifyEmailService,
} from "@/apis/distributorApis/DownlineServices";
import ModalWrapper from "@/components/modal/ModalWrapper";
import ReactjsOtpInputModal from "@/components/modal/ReactjsOtpInputModal";
// import OtpComponent from "@/components/OtpComponent";
import { DistributorContext } from "@/context/DistributorContext";
import React, { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";
import toast from "react-hot-toast";
// import { MdOutlineSecurityUpdateGood } from "react-icons/md";

interface Props {
  toggle: boolean;
  setToggle: (value: boolean) => void;
  handleResendOtp: () => void;
}

const EmailOtpModal = ({ toggle, setToggle }: Props) => {
  const { watch, setValue } = useFormContext();

  const [OtpValue, setOtpValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { VerifyEmailDistributor, setVerifyEmailDistributor } =
    DistributorContext();
  const { email } = watch();

  // State for resend OTP button
  const [resendDisabled, setResendDisabled] = useState<boolean>(true); // Disable resend button initially
  const [countdown, setCountdown] = useState<number>(60); // 60-second countdown

  const handleEnterOtp = async () => {
    setIsLoading(true);

    const formdata = new FormData();
    formdata.append("email_otp", OtpValue);
    formdata.append("email", email);

    const response = await handleVerifyEmailOtp(formdata);

    if (response?.status === "success") {
      toast.success(response?.message);
      setToggle(false);
      setVerifyEmailDistributor({
        ...VerifyEmailDistributor,
        isEmailVerified: true,
      });
    } else {
      toast.error(response?.message);
    }

    setIsLoading(false);
  };

  const handleResendOtp = async () => {
    const formdata = new FormData();
    formdata.append("email", email);

    const response = await handleVerifyEmailService(formdata);

    if (response?.status === "success") {
      toast.success(response?.message);
    } else {
      toast.error(response?.message);
    }
  };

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

  useEffect(() => {
    if (toggle) {
      setCountdown(60);
      setResendDisabled(true);
    }
  }, [toggle]);

  useEffect(() => {
    if (VerifyEmailDistributor?.email_otp) {
      setOtpValue(String(VerifyEmailDistributor?.email_otp));
    }
  }, [VerifyEmailDistributor?.email_otp]);

  return (
    <ModalWrapper
      className={"max-w-[400px]"}
      model={toggle}
      modeltitle="email Verification"
      handleClose={() => {
        setToggle(false);
      }}
    >
      <div className="p-3 lg:p-5 flex justify-center items-start flex-col space-y-3 text-start">
        <h1 className="text-font16 font-semibold text-start">
          OTP Verification
        </h1>
        <p>We have sent you a code in your email</p>
        {/* <OtpComponent
          handleEnterOtp={(value) => setOtpValue(value)}
          value={OtpValue}
          type="password"
          maxlength={6}
        /> */}
        <ReactjsOtpInputModal
          otp={OtpValue}
          handleChange={(otp) => {
            setOtpValue(otp);
          }}
          maxlength={6}
          type="password"
        />

        <p className="text-font16 font-bold">
          If you don&apos;t receive the code!{" "}
          <button
            type="button"
            className={`text-red underline ${
              resendDisabled ? "opacity-50 cursor-not-allowed text-font14" : ""
            }`}
            onClick={() => {
              setOtpValue("");
              handleResendOtp();
              setCountdown(60);
              setResendDisabled(true);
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
              setToggle(false);
              setValue(`email_otp`, "");
              setCountdown(60);
            }}
            type="button"
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            className="btn-red"
            type="button"
            onClick={handleEnterOtp}
            disabled={isLoading}
          >
            {isLoading ? "Loading..." : "Verify OTP"}
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
};

export default EmailOtpModal;
