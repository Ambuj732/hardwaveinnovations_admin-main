import { DistributorContext } from "@/context/DistributorContext";
import { useFormContext } from "react-hook-form";
import FormNumber from "../../_DistComponents/forminputs/FormNumber";

const VerifyAadharComponent = () => {
  const {
    register,
    watch,
    formState: { errors },
  } = useFormContext();
  const { aadhaar_card } = watch();
  const {
    VerifyPhoneNumberDistributor,
    VerifyEmailDistributor,
    DistributorPancardData,
  } = DistributorContext();
  return (
    <>
      <FormNumber
        inputLable="Aadhaar Number"
        inputname="aadhaar_card"
        register={register}
        errors={errors}
        mandatory={true}
        disabled={
          Number(
            (
              DistributorPancardData?.result as { aadhaar_number: string }
            )?.aadhaar_number?.slice(-4)
          ) === Number(aadhaar_card?.slice(-4)) ||
          !(VerifyEmailDistributor?.isEmailVerified as boolean) ||
          !(VerifyPhoneNumberDistributor?.isPhoneVerified as boolean)
        }
      />
    </>
  );
};

export default VerifyAadharComponent;

// !!=============================================== do not remove this code ===================================

// const [isLoading, setIsLoading] = useState(false);
// const [OpenOtpModalToggle, setOpenOtpModalToggle] = useState(false);
// const [AadharInfoToggle, setAadharInfoToggle] = useState(false);

// const handleVerifyAadharCard = async () => {
//   setIsLoading(true);

//   if (!aadhaar_card) {
//     toast.error("Please enter aadhaar number");
//     return;
//   }

//   const formdata = new FormData();
//   formdata.append("aadhaar_card", aadhaar_card);
//   formdata.append(
//     "dh_id",
//     dhCategory === "SUPER DISTRIBUTOR"
//       ? "1"
//       : dhCategory === "MASTER DISTRIBUTOR"
//       ? "2"
//       : "3"
//   );

//   const response = await handleVerifyAdharService(formdata);

//   if (response?.status === "success") {
//     toast.success(response.message);
//     setOpenOtpModalToggle(true);
//     setDistributorVerifyOtpData({
//       aadhaar_otp: response?.data?.aadhaar_otp,
//       ref_id: response?.data?.ref_id,
//       isAadhaarVerified: false,
//     });
//   } else {
//     toast.error(response?.message);
//   }

//   setIsLoading(false);
// };

// useEffect(() => {
//   if (DistributorVerifyOtpData?.aadhar_verified) {
//     setAadharInfoToggle(true);
//   }
// }, [DistributorVerifyOtpData?.aadhar_verified]);
// <div className="relative">
//   {(DistributorVerifyOtpData?.aadhar_verified as boolean) && (
//     <>
//       <ModalWrapper
//         className={`${
//           !DistributorVerifyOtpData?.aadhar_verified ? "hidden" : "block"
//         } max-w-[500px]`}
//         model={AadharInfoToggle}
//         modeltitle="Aadhaar Info"
//         handleClose={() => setAadharInfoToggle(false)}
//       >
//         <div>
//           <div className="p-3">
//             <div className="flex justify-start items-start gap-3">
//               <h1 className="font-medium min-w-[100px]">Name</h1>
//               <p className="text-sm">
//                 {(DistributorVerifyOtpData?.name as string) || ""}
//               </p>
//             </div>
//             <div className="flex justify-start items-start gap-3 ">
//               <h1 className="font-medium min-w-[100px]">Address</h1>
//               <p className="text-sm">
//                 {(DistributorVerifyOtpData?.address as string) || ""}
//               </p>
//             </div>
//             <div className="flex justify-start items-start gap-3 ">
//               <h1 className="font-medium min-w-[100px]">City</h1>
//               <p className="text-sm">
//                 {(DistributorVerifyOtpData?.city as string) || ""}
//               </p>
//             </div>
//             <div className="flex justify-start items-start gap-3 ">
//               <h1 className="font-medium min-w-[100px]">State</h1>
//               <p className="text-sm">
//                 {(DistributorVerifyOtpData?.state as string) || ""}
//               </p>
//             </div>
//             <div className="flex justify-start items-start gap-3 ">
//               <h1 className="font-medium min-w-[100px]">Pincode</h1>
//               <p className="text-sm">
//                 {(DistributorVerifyOtpData?.pincode as string) || ""}
//               </p>
//             </div>
//             <button
//               className="btn-blue mt-5"
//               onClick={() => {
//                 setAadharInfoToggle(false);
//                 setDistributorVerifyOtpData({
//                   ...DistributorVerifyOtpData,
//                   isInfoSubmitClicked: true,
//                 });
//                 setValue("name", DistributorVerifyOtpData?.name);
//               }}
//               type="button"
//             >
//               Submit
//             </button>
//           </div>
//         </div>
//       </ModalWrapper>
//     </>
//   )}

//   {(DistributorVerifyOtpData?.aadhar_verified as boolean) && (
//     <div className="border border-darkBlue flex rounded-full w-fit absolute right-0">
//       <AiOutlineInfo
//         className="text-darkBlue cursor-pointer"
//         onClick={() => setAadharInfoToggle(true)}
//       />
//     </div>
//   )}

//   {OpenOtpModalToggle && (
//     <AadhaarOtpModal
//       toggle={OpenOtpModalToggle}
//       setToggle={() => setOpenOtpModalToggle(false)}
//       handleResendOtp={handleVerifyAadharCard}
//     />
//   )}
//   <FormInputVerifyDt
//     label={`Aadhaar Number `}
//     name="aadhaar_card"
//     register={register}
//     mandatory={true}
//     errors={errors}
//     btnName="get otp"
//     handleBtnClick={handleVerifyAadharCard}
//     isLoading={isLoading}
//     disabled={DistributorVerifyOtpData?.aadhar_verified as boolean}
//     // isButton={DistributorVerifyOtpData?.aadhar_verified}
//     isButton={
//       !(
//         VerifyEmailDistributor?.isEmailVerified &&
//         VerifyPhoneNumberDistributor?.isPhoneVerified &&
//         !DistributorVerifyOtpData?.aadhar_verified
//       )
//     }
//     // VerifyEmailDistributor,VerifyPhoneNumberDistributor
//   />
// </div>
