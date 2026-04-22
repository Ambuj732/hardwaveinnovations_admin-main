import React, { useState } from "react";
import toast from "react-hot-toast";
import { useFormContext } from "react-hook-form";
import FormInputVerifyDt from "../../_DistComponents/forminputs/FormInputVerifyDt";
import { handleVerifyEmailService } from "@/apis/distributorApis/DownlineServices";
import EmailOtpModal from "./_OtpModals/EmailOtpModal";
import { DistributorContext } from "@/context/DistributorContext";

const VerifyEmailComponent = () => {
  const {
    register,
    formState: { errors },
    watch,
  } = useFormContext();

  const { email } = watch();

  const [isLoading, setIsLoading] = useState(false);
  const [OpenOtpModalToggle, setOpenOtpModalToggle] = useState(false);
  const { VerifyEmailDistributor, setVerifyEmailDistributor } =
    DistributorContext();

  const handleVerifyEmail = async () => {
    setIsLoading(true);

    const formdata = new FormData();
    formdata.append("email", email);

    const response = await handleVerifyEmailService(formdata);

    if (response?.status === "success") {
      toast.success(response.message);
      setOpenOtpModalToggle(true);
      setVerifyEmailDistributor({
        email_otp: response?.data?.email_otp,
        email: email,
      });
    } else {
      if (response?.detail) {
        toast.error(response?.detail);
      } else {
        toast.error(response?.message);
      }
    }

    setIsLoading(false);
  };

  return (
    <div>
      <EmailOtpModal
        toggle={OpenOtpModalToggle}
        setToggle={() => setOpenOtpModalToggle(false)}
        handleResendOtp={() => handleVerifyEmail()}
      />
      <FormInputVerifyDt
        label="Email"
        name="email"
        register={register}
        mandatory={true}
        errors={errors}
        btnName="get otp"
        handleBtnClick={() => handleVerifyEmail()}
        isLoading={isLoading}
        disabled={VerifyEmailDistributor?.isEmailVerified as boolean}
        isButton={VerifyEmailDistributor?.isEmailVerified as boolean}
      />
    </div>
  );
};

export default VerifyEmailComponent;
