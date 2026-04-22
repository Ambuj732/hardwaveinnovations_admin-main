import React, { useState } from "react";
import toast from "react-hot-toast";
// import PhonenumberOtpModal from "./PhonenumberOtpModal";
import { useFormContext } from "react-hook-form";
import { DistributorContext } from "@/context/DistributorContext";
import { handleVerifyPhoneService } from "@/apis/distributorApis/DownlineServices";
import FormInputVerifyDt from "../../_DistComponents/forminputs/FormInputVerifyDt";
import PhonenumberOtpModal from "./_OtpModals/PhonenumberOtpModal";

const VerifyPhonenumberComponent = () => {
  const {
    register,
    formState: { errors },
    watch,
  } = useFormContext();
  const { contact_no, partner_category } = watch();

  const [isLoading, setIsLoading] = useState(false);
  const [OpenOtpModalToggle, setOpenOtpModalToggle] = useState(false);
  const { VerifyPhoneNumberDistributor, setVerifyPhoneNumberDistributor } =
    DistributorContext();

  const handleVerifyAadharCard = async () => {
    if (!contact_no) {
      toast.error("Please enter phone number");
      return;
    }

    if (contact_no.length !== 10) {
      toast.error("Please enter valid phone number");
      return;
    }

    setIsLoading(true);

    const formdata = new FormData();

    formdata.append("contact_no", contact_no);
    formdata.append("dh_id", partner_category);

    const response = await handleVerifyPhoneService(formdata);

    if (response?.status === "success") {
      toast.success(response.message);
      setOpenOtpModalToggle(true);
      setVerifyPhoneNumberDistributor({
        contact_otp: response?.data?.contact_otp,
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
    <>
      {OpenOtpModalToggle && (
        <PhonenumberOtpModal
          toggle={OpenOtpModalToggle}
          setToggle={() => setOpenOtpModalToggle(false)}
          handleResendOtp={() => handleVerifyAadharCard()}
        />
      )}
      <FormInputVerifyDt
        label="Phone Number"
        name="contact_no"
        register={register}
        mandatory={true}
        errors={errors}
        btnName="get otp"
        handleBtnClick={() => handleVerifyAadharCard()}
        isLoading={isLoading}
        isButton={VerifyPhoneNumberDistributor?.isPhoneVerified as boolean}
        disabled={
          (VerifyPhoneNumberDistributor?.isPhoneVerified as boolean) ||
          isLoading
        }
      />
    </>
  );
};

export default VerifyPhonenumberComponent;
