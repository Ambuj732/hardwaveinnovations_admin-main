import React, { useState } from "react";
import toast from "react-hot-toast";
import { useFormContext } from "react-hook-form";
import InputButton from "./_NewOnbordingComponent/InputButton";
import VerifyNewOnboardingOtpModal from "./_NewOnbordingComponent/VerifyNewOnboardingOtpModal";
import { handelAddPartner } from "@/apis/adminApis/users/AddusersApis";

const VerifyContactDetail = ({
  emailVerified,
  setEmailVerified,
  contactVerified,
  setContactVerified,
}: {
  emailVerified: boolean;
  setEmailVerified: React.Dispatch<React.SetStateAction<boolean>>;
  contactVerified: boolean;
  setContactVerified: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const {
    register,
    formState: { errors },
    watch,
    setValue,
  } = useFormContext();

  const [contactLoading, setContactLoading] = useState(false);
  const [contactOtp, setContactOtp] = useState(false);
  const [contactOtpLoading, setContactOtpLoading] = useState(false);
  const [emailOtp, setEmailOtp] = useState(false);
  const [emailLoading, setEmailLoading] = useState(false);
  const [emailOtpLoading, setEmailOtpLoading] = useState(false);

  const { contact_no, email, email_otp, contact_otp, partner_category } =
    watch();
  const onVerifyContactNumber = async () => {
    if (contact_no && !errors?.contact_no?.message) {
      setContactLoading(true);
      const formData = new FormData();
      formData.append("contact_no", contact_no);
      formData.append("dh_id", partner_category);
      const verifyContact = await handelAddPartner(formData);
      if (verifyContact?.status === "success") {
        toast.success(verifyContact?.message);
        localStorage.setItem("contactNo", contact_no);
        setContactOtp(true);
        setContactLoading(false);
      } else {
        toast.error(verifyContact?.message);
        setContactLoading(false);
      }
    } else {
      if (errors?.aadhar_number?.message) {
        toast.error(errors?.aadhar_number?.message as string);
      }
      if (!contact_no) toast.error("please enter contact number");
      return;
    }
  };

  const onVerifyContactOtp = async () => {
    setContactOtpLoading(true);
    const formData = new FormData();
    formData.append("contact_otp", contact_otp);
    formData.append("contact_no", `${localStorage.getItem("contactNo")}`);
    const verifyContactOtp = await handelAddPartner(formData);
    if (verifyContactOtp?.status === "success") {
      toast.success(verifyContactOtp?.message);
      localStorage.removeItem("contact_otp");
      localStorage.removeItem("contactNo");
      setContactOtp(false);
      setContactOtpLoading(false);
      setContactVerified(true);
    } else {
      toast.error(verifyContactOtp?.message);
      setContactOtpLoading(false);
      setContactOtpLoading(false);
    }
  };

  const onVerifyEmail = async () => {
    if (email && !errors?.email?.message) {
      setEmailLoading(true);
      const formData = new FormData();
      formData.append("email", email);
      const verifyEmail = await handelAddPartner(formData);
      if (verifyEmail?.status === "success") {
        toast.success(verifyEmail?.message);
        localStorage.setItem("email", email);
        setEmailOtp(true);
        setEmailLoading(false);
      } else {
        toast.error(verifyEmail?.message);
        setEmailLoading(false);
      }
    } else {
      if (errors?.aadhar_number?.message) {
        toast.error(errors?.aadhar_number?.message as string);
      }
      if (!email) toast.error("please enter email id");
      return;
    }
  };

  const onVerifyEmailOtp = async () => {
    setEmailOtpLoading(true);
    const formData = new FormData();
    formData.append("email", `${localStorage.getItem("email")}`);
    formData.append("email_otp", email_otp);
    const verifyEmailOtp = await handelAddPartner(formData);
    if (verifyEmailOtp?.status === "success") {
      toast.success(verifyEmailOtp?.message);
      localStorage.removeItem("email");
      setEmailOtp(false);
      setEmailOtpLoading(false);
      setEmailVerified(true);
    } else {
      toast.error(verifyEmailOtp?.message);
      setEmailOtpLoading(false);
    }
  };

  const handleResendOtp = async ({ isContact }: { isContact?: boolean }) => {
    const formData = new FormData();
    if (isContact) {
      formData.append("contact_no", contact_no);
    } else {
      formData.append("email", email);
    }
    const verifyContact = await handelAddPartner(formData);
    if (verifyContact?.status === "success") {
      toast.success(verifyContact?.message);
    } else {
      toast.error(verifyContact?.message);
    }
  };

  // useEffect(() => {
  //   if (contactOtp) {
  //     const getOtp = localStorage.getItem("contact_otp");
  //     setValue("contact_otp", getOtp);
  //   }
  // }, [contactOtp]);

  return (
    <>
      {contactOtp && (
        <VerifyNewOnboardingOtpModal
          toggle={contactOtp}
          setToggle={setContactOtp}
          setValueKey="contact_otp"
          maxlength={6}
          handleResendOtp={() => {
            setValue("contact_otp", "");
            handleResendOtp({ isContact: true });
          }}
          handelSubmitOtp={() => onVerifyContactOtp()}
          isSubmitting={contactOtpLoading}
        />
      )}{" "}
      {emailOtp && (
        <VerifyNewOnboardingOtpModal
          toggle={emailOtp}
          setToggle={setEmailOtp}
          setValueKey="email_otp"
          maxlength={6}
          handleResendOtp={() => {
            setValue("email_otp", "");
            handleResendOtp({ isContact: false });
          }}
          handelSubmitOtp={() => onVerifyEmailOtp()}
          isSubmitting={emailOtpLoading}
        />
      )}
      <InputButton
        inputLable="contact Number"
        type="number"
        inputname="contact_no"
        inputplaceholder="enter contact number"
        btnname="get otp"
        btnclick={onVerifyContactNumber}
        register={register}
        errors={errors}
        mandatory={true}
        loading={contactLoading}
        disabled={false || contactVerified}
        btnremove={!contactVerified}
      />
      <InputButton
        inputLable="email"
        inputname="email"
        type="text"
        inputplaceholder="enter email number"
        btnname="get otp"
        btnclick={onVerifyEmail}
        register={register}
        errors={errors}
        mandatory={true}
        loading={emailLoading}
        disabled={false || emailVerified}
        btnremove={!emailVerified}
      />
      <div className="hidden xl:block"> </div>
    </>
  );
};

export default VerifyContactDetail;
