import { handleVerifyPhoneNumberOtp } from "@/apis/distributorApis/DownlineServices";
import ModalWrapper from "@/components/modal/ModalWrapper";
import ReactjsOtpInputModal from "@/components/modal/ReactjsOtpInputModal";
// import OtpComponent from "@/components/OtpComponent";
import { DistributorContext } from "@/context/DistributorContext";
import React, { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";
import toast from "react-hot-toast";

interface Props {
  toggle: boolean;
  setToggle: React.Dispatch<React.SetStateAction<boolean>>;
  handleResendOtp: () => void;
}

const PhonenumberOtpModal = ({ toggle, setToggle, handleResendOtp }: Props) => {
  const { VerifyPhoneNumberDistributor, setVerifyPhoneNumberDistributor } =
    DistributorContext();

  const { watch } = useFormContext();
  const { contact_no } = watch();

  const [OtpValue, setOtpValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [resendDisabled, setResendDisabled] = useState<boolean>(true);
  const [countdown, setCountdown] = useState<number>(60);

  const handleEnterOtp = async () => {
    if (!OtpValue) {
      toast.error("Please enter OTP");
      return;
    }

    setIsLoading(true);

    const formdata = new FormData();
    formdata.append("contact_otp", OtpValue);
    formdata.append("contact_no", contact_no);

    const response = await handleVerifyPhoneNumberOtp(formdata);

    if (response?.status === "success") {
      toast.success(response?.message);
      setToggle(false);
      setVerifyPhoneNumberDistributor({
        ...VerifyPhoneNumberDistributor,
        isPhoneVerified: true,
      });
    } else {
      toast.error(response?.message);
    }

    setIsLoading(false);
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (resendDisabled && countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (countdown === 0) {
      setResendDisabled(false);
    }
    return () => clearInterval(timer);
  }, [resendDisabled, countdown]);

  useEffect(() => {
    if (toggle) {
      setCountdown(60);
      setResendDisabled(true);
    }
  }, [toggle]);

  return (
    <ModalWrapper
      className={"max-w-[400px]"}
      model={toggle}
      modeltitle="phone Verification"
      handleClose={() => {
        setToggle(false);
      }}
    >
      <div className="p-3 lg:p-5 flex justify-center items-start flex-col space-y-2 text-start">
        <h1 className="text-font16 font-semibold text-start">
          OTP Verification
        </h1>
        <p>We have sent you a code in your phone number</p>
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
            className={`text-redColor underline ${
              resendDisabled ? "opacity-50 cursor-not-allowed text-font14" : ""
            }`}
            onClick={() => {
              setOtpValue("");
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
              setOtpValue("");
              setToggle(false);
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

export default PhonenumberOtpModal;
