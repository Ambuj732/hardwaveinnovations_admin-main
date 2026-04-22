"use client";
import React, { useEffect, useState } from "react";
import InputButton from "./_NewOnbordingComponent/InputButton";
import { useFormContext } from "react-hook-form";
import { handelAddPartner } from "@/apis/adminApis/users/AddusersApis";
import toast from "react-hot-toast";
import PanModal from "./_NewOnbordingComponent/PanModal";
import FormInputText from "../../_AdminComponent/admin_forminputs/FormInputText";

const VerifyDocumentsDetails = ({
  contactVerified,
  emailVerified,
  panDetails,
  setPanDetails,
}: {
  contactVerified: boolean;
  emailVerified: boolean;
  panDetails: Record<string, string>;
  setPanDetails: React.Dispatch<React.SetStateAction<Record<string, string>>>;
}) => {
  const [panLoading, setPanLoading] = useState(false);
  const [panmodel, setPanmodel] = useState(false);
  const [isPanLinked, setIsPanLinked] = useState(false);

  const {
    formState: { errors },
    watch,
    register,
  } = useFormContext();

  const { aadhar_number, pan_card } = watch();

  const onVerifyPan = async () => {
    if (pan_card && !errors?.pan_card?.message) {
      setPanLoading(true);
      const formData = new FormData();
     formData.append("pan_card", pan_card.trim().toUpperCase());
      formData.append("dh_id", "");

      const verifyAadhaar = await handelAddPartner(formData);
      if (verifyAadhaar?.status === "success") {
        toast.success(verifyAadhaar?.message);
        setPanDetails(verifyAadhaar?.data);
        setPanLoading(false);
        setPanmodel(true);
      } else {
        toast.error(verifyAadhaar?.message);
        setPanLoading(false);
      }
    } else {
      if (errors?.pan?.message) {
        toast.error(errors?.pan?.message as string);
      }
      if (!pan_card) toast.error("please enter pan number");
      return;
    }
  };

  useEffect(() => {
    if (
      Number(
        (
          panDetails?.result as unknown as {
            aadhaar_number: string;
          }
        )?.aadhaar_number?.slice(-4)
      ) === Number((aadhar_number as string)?.slice(-4)) &&
      aadhar_number
    ) {
      // toast.error("Aadhaar and Pancard are not linked");
      setIsPanLinked(false);
    } else {
      setIsPanLinked(true);
    }
  }, [panDetails]);

  return (
    <>
      {panmodel && (
        <PanModal
          panmodel={panmodel}
          setPanmodel={setPanmodel}
          panDetails={panDetails}
        />
      )}

      <FormInputText
        inputLable="aadhaar Number"
        inputname="aadhar_number"
        register={register}
        errors={errors}
        mandatory={true}
        disabled={
          Number(
            (
              panDetails?.result as unknown as { aadhaar_number: string }
            )?.aadhaar_number?.slice(-4)
          ) === Number(aadhar_number?.slice(-4)) ||
          (!contactVerified && !emailVerified)
        }
      />

      <InputButton
        inputLable="pan Number"
        inputname="pan_card"
        type="text"
        inputplaceholder="enter pan number"
        btnname="verify pan"
        btnclick={onVerifyPan}
        register={register}
        errors={errors}
        mandatory={true}
        loading={panLoading}
        uppercase
        disabled={
          !aadhar_number ||
          // !isAadhaarVerified ||
          Number(
            (
              panDetails?.result as unknown as { aadhaar_number: string }
            )?.aadhaar_number?.slice(-4)
          ) === Number(aadhar_number?.slice(-4))
        }
        btnremove={isPanLinked}
        isLinked={
          (panDetails?.result as unknown as { aadhaar_number: string })
            ? Number(
                (
                  panDetails?.result as unknown as { aadhaar_number: string }
                )?.aadhaar_number?.slice(-4)
              ) !== Number(aadhar_number?.slice(-4))
            : false
        }
        // isLinked={
        //   !aadhaarDetails ||
        //   (Number(
        //     (
        //       panDetails?.result as unknown as { aadhaar_number: string }
        //     )?.aadhaar_number?.slice(-4)
        //   ) !== Number(aadhar_number?.slice(-4)) &&
        //     !panDetails)
        // }
        panLinkedMessage={
          Number(
            (
              panDetails?.result as unknown as { aadhaar_number: string }
            )?.aadhaar_number?.slice(-4)
          ) === Number(aadhar_number?.slice(-4)) &&
          (panDetails?.result as unknown as { aadhaar_linked: string })
            ?.aadhaar_linked
            ? "pan number is linked with Aadhaar"
            : ""
        }
        isInfo={
          (panDetails?.result as unknown as { aadhaar_number: string })
            ?.aadhaar_number
            ? true
            : false
        }
        handelInfo={() =>
          (panDetails?.result as unknown as { dob: string })?.dob
            ? setPanmodel(true)
            : ""
        }
      />

      <FormInputText
        inputLable="Alternate Number"
        inputname="alternate_contact_no"
        inputplaceholder="Alternate Number"
        register={register}
        errors={errors}
        mandatory={true}
        disabled={!contactVerified || !emailVerified}
      />
    </>
  );
};

export default VerifyDocumentsDetails;

{
  /*

    {/* {aadhaarmodel && (
        <AadhaarModal
          aadhaarmodel={aadhaarmodel}
          setAadhaarmodel={setAadhaarmodel}
          aadhaarDetails={aadhaarDetails}
          isAadhaarInfo={isAadhaarInfo}
          setAadhrDetails={setAadhrDetails}
        />
      )} {aadharOtp?.ref_id && openAdharOtpModel && (
        <VerifyNewOnboardingOtpModal
          toggle={openAdharOtpModel}
          setToggle={setOpenAdharOtpModel}
          setValueKey="aadhaar_otp"
          maxlength={6}
          isSubmitting={otpLoading}
          handelSubmitOtp={onVerifyAadharOtp}
          handleResendOtp={() => {
            setValue("aadhaar_otp", "");
            handleResendOtp();
          }}
        />
      )} *  {/* <InputButton
        inputLable="aadhaar Number"
        type="number"
        inputname="aadhar_number"
        inputplaceholder="enter aadhaar number"
        btnname="get otp"
        btnclick={onVerifyAadhaar}
        register={register}
        errors={errors}
        mandatory={true}
        loading={aadharLoading}
        disabled={
          !contactVerified ||
          !emailVerified ||
          panDetails.status === "VALID" ||
          isAadhaarVerified
        }
        btnremove={aadhrDetails.status !== "VALID"}
        isInfo={aadhaarDetails?.name ? true : false}
        handelInfo={() => {
          if (aadhaarDetails?.name) {
            setAadhaarmodel(true);
            setIsAadhaarInfo(true);
          }
        }}
      /> *
  // const onVerifyAadhaar = async () => {
  //   if (aadhar_number && !errors?.aadhar_number?.message) {
  //     setAadharLoading(true);
  //     const formData = new FormData();
  //     formData.append("aadhaar_card", aadhar_number);
  //     formData.append("dh_id", "");
  //     const verifyAadhaar = await handelAddPartner(formData);
  //     if (verifyAadhaar?.status === "success") {
  //       toast.success(verifyAadhaar?.message);
  //       setAadharOtp(verifyAadhaar?.data);
  //       setOpenAdharOtpModel(true);
  //       localStorage.setItem("ref_id", verifyAadhaar?.data?.ref_id);
  //       setAadharLoading(false);
  //     } else {
  //       toast.error(verifyAadhaar?.message);
  //       setAadharLoading(false);
  //     }
  //   } else {
  //     if (errors?.aadhar_number?.message) {
  //       toast.error(errors?.aadhar_number?.message as string);
  //     }
  //     if (!aadhar_number) toast.error("please enter aadhaar number");
  //     return;
  //   }
  // };

  // const onVerifyAadharOtp = async () => {
  //   if (aadhaar_otp && !errors?.aadhaar_otp?.message) {
  //     setOtpLoading(true);
  //     const formData = new FormData();
  //     formData.append("aadhaar_otp", aadhaar_otp);
  //     formData.append("dh_id", "");

  //     formData.append(
  //       "ref_id",
  //       (aadharOtp?.ref_id as unknown as { transactionId: string })
  //         ?.transactionId
  //     );
  //     formData.append(
  //       "fwdp",
  //       (aadharOtp?.ref_id as unknown as { fwdp: string })?.fwdp
  //     );
  //     formData.append(
  //       "codeVerifier",
  //       (aadharOtp?.ref_id as unknown as { codeVerifier: string })?.codeVerifier
  //     );
  //     const verifyAadhaar = await handelAddPartner(formData);
  //     if (verifyAadhaar?.status === "success") {
  //       toast.success(verifyAadhaar?.message);
  //       setAadhaarmodel(true);
  //       setAadhaarDetails(verifyAadhaar?.aadhaar_data?.model);
  //       setOtpLoading(false);
  //       localStorage.removeItem("ref_id");
  //       setOpenAdharOtpModel(false);
  //       setValue("aadhaar_otp", "");
  //       if (verifyAadhaar?.status === "success") {
  //         setIsAadhaarVerified(true);
  //       }
  //     } else {
  //       toast.error(verifyAadhaar?.message);
  //       setOtpLoading(false);
  //     }
  //   } else {
  //     if (errors?.aadhaar_otp?.message) {
  //       toast.error(errors?.aadhaar_otp?.message as string);
  //     }
  //     if (!aadhaar_otp) toast.error("please enter aadhaar number");
  //     return;
  //   }
  // };

  // const handleResendOtp = async () => {
  //   const formData = new FormData();
  //   formData.append("aadhaar_card", aadhar_number);
  //   formData.append("dh_id", "");

  //   const verifyContact = await handelAddPartner(formData);
  //   if (verifyContact?.status === "success") {
  //     toast.success(verifyContact?.message);
  //   } else {
  //     toast.error(verifyContact?.message);
  //   }
  // };

  // aadhrDetails: Record<string, string>;
  // setAadhrDetails: React.Dispatch<React.SetStateAction<Record<string, string>>>;

    // const [aadharLoading, setAadharLoading] = useState(false);
  // const [isAadhaarVerified, setIsAadhaarVerified] = useState(false);
  // const [aadhaarDetails, setAadhaarDetails] = useState<Record<string, string>>(
  //   {}
  // );
  // const [aadhaarmodel, setAadhaarmodel] = useState(false);
  // const [isAadhaarInfo, setIsAadhaarInfo] = useState(false);
  // const [aadharOtp, setAadharOtp] = useState<Record<string, string>>({});
  // const [openAdharOtpModel, setOpenAdharOtpModel] = useState(false);
  // const [otpLoading, setOtpLoading] = useState(false);
  
  */
}
