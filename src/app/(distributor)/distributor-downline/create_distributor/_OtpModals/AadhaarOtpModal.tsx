import { handleVerifyAdharOtpService } from "@/apis/distributorApis/DownlineServices";
import ModalWrapper from "@/components/modal/ModalWrapper";
import ReactjsOtpInputModal from "@/components/modal/ReactjsOtpInputModal";
// import OtpComponent from "@/components/OtpComponent";
import { DistributorContext } from "@/context/DistributorContext";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

interface Props {
  toggle: boolean;
  setToggle: React.Dispatch<React.SetStateAction<boolean>>;
  handleResendOtp: () => void;
}

const AadhaarOtpModal = ({ toggle, setToggle, handleResendOtp }: Props) => {
  const { DistributorVerifyOtpData, setDistributorVerifyOtpData } =
    DistributorContext();

  const [OtpValue, setOtpValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [resendDisabled, setResendDisabled] = useState<boolean>(true);
  const [countdown, setCountdown] = useState<number>(60);

  const handleEnterOtp = async () => {
    setIsLoading(true);

    const formdata = new FormData();
    formdata.append("aadhaar_otp", OtpValue);
    formdata.append(
      "ref_id",
      (
        DistributorVerifyOtpData?.ref_id as unknown as {
          transactionId: string;
        }
      )?.transactionId
    );
    formdata.append(
      "fwdp",
      (
        DistributorVerifyOtpData?.ref_id as unknown as {
          fwdp: string;
        }
      )?.fwdp
    );
    formdata.append(
      "codeVerifier",
      (
        DistributorVerifyOtpData?.ref_id as unknown as {
          codeVerifier: string;
        }
      )?.codeVerifier
    );
    const response = await handleVerifyAdharOtpService(formdata);

    if (response?.status === "success") {
      toast.success(response?.message);
      setToggle(false);
      setDistributorVerifyOtpData({
        ...DistributorVerifyOtpData,
        name: response?.aadhaar_data?.model?.name,
        address: `
        ${response?.aadhaar_data?.model?.address?.house || ""}
        ${response?.aadhaar_data?.model?.address?.street || ""}
        ${response?.aadhaar_data?.model?.address?.landmark || ""}
        ${response?.aadhaar_data?.model?.address?.loc || ""}
        ${response?.aadhaar_data?.model?.address?.vtc || ""}
        ${response?.aadhaar_data?.model?.address?.po || ""}
        ${response?.aadhaar_data?.model?.address?.subdist || ""}
        ${response?.aadhaar_data?.model?.address?.dist || ""}
        ${response?.aadhaar_data?.model?.address?.state || ""}
        ${response?.aadhaar_data?.model?.address?.pc || ""}
        ${response?.aadhaar_data?.model?.address?.country || ""}
        `
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean)
          .join(", "),
        city: response?.aadhaar_data?.model?.address?.dist,
        state: response?.aadhaar_data?.model?.address?.state,
        existing_state: response?.aadhaar_data?.model?.existing_state,
        existing_city: response?.aadhaar_data?.model?.existing_city,
        pincode: response?.aadhaar_data?.model?.address?.pc,
        aadhar_verified: true,
      });
    } else {
      toast.error(response?.message || response?.msg);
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
      modeltitle="Aadhaar Verification"
      handleClose={() => {
        setToggle(false);
      }}
    >
      <div className="p-3 lg:p-5 flex justify-center items-start flex-col space-y-3 text-start">
        <h1 className="text-fontSize16 font-semibold text-start">
          OTP Verification
        </h1>
        <p>We have sent you a code in your phone number</p>

        {/* <OtpComponent
          handleEnterOtp={(value) => setOtpValue(value)}
          value={OtpValue}
          type="password"
          maxlength={6}
        />
         */}
        <ReactjsOtpInputModal
          otp={OtpValue}
          handleChange={(otp) => {
            setOtpValue(otp);
          }}
          maxlength={6}
          type="password"
        />

        <p className="text-fontSize16 font-bold">
          If you don&apos;t receive the code!{" "}
          <button
            type="button"
            className={`text-darkBlue underline ${
              resendDisabled
                ? "opacity-50 cursor-not-allowed text-fontSize14"
                : ""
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

        <div className="flex justify-center items-center gap-4">
          <button
            className="btn-blue"
            onClick={() => {
              setToggle(false);
              setOtpValue("");
            }}
            type="button"
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            className="btn-blue"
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

export default AadhaarOtpModal;
