import React, { useEffect, useState } from "react";
import { useForm, SubmitHandler, FieldValues } from "react-hook-form";
import toast from "react-hot-toast";
import { useParams, useRouter } from "next/navigation";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { handleAproveForm } from "@/apis/adminApis/users/AddusersApis";
import { AdminContext } from "@/context/AdminContext";
import ButtonLoader from "@/components/Buttons/ButtonLoader";

const rejectSchema = yup.object().shape({
  reason: yup.string().required("Reason is required"),
});

type CheckBoxFields = {
  shop_image: boolean;
  upline_image: boolean;
  profile_image: boolean;
  pan_card_image: boolean;
  back_aadhaar_image: boolean;
  front_aadhaar_image: boolean;
  passbook_cheque_image: boolean;
};

const defaultCheckboxes: CheckBoxFields = {
  shop_image: false,
  upline_image: false,
  profile_image: false,
  pan_card_image: false,
  back_aadhaar_image: false,
  front_aadhaar_image: false,
  passbook_cheque_image: false,
};

const CheckBoxItem = ({
  label,
  field,
  checked,
  onChange,
  disabled,
}: {
  label: string;
  field: keyof CheckBoxFields;
  checked: boolean;
  onChange: (field: keyof CheckBoxFields) => void;
  disabled: boolean;
}) => (
  <div className="py-1 px-2 flex justify-start items-center gap-3">
    <input
      type="checkbox"
      checked={checked}
      onChange={() => onChange(field)}
      className="w-4 h-4 accent-darkBlue"
      disabled={disabled}
    />
    <p className="font-medium text-font14">{label}</p>
  </div>
);

const ApproveRejectPart = ({
  KycInfoById,
}: {
  KycInfoById: Record<string, string> | null;
}) => {
  const router = useRouter();

  const params = useParams();
  const { setAdminWalletChange } = AdminContext();
  const [checkBoxValue, setCheckBoxValue] =
    useState<CheckBoxFields>(defaultCheckboxes);
  const [approveLoading, setApproveLoading] = useState(false);
  const [rejectLoading, setRejectLoading] = useState(false);
  const [reKycLoading, setReKycLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(rejectSchema),
  });

  const toggleCheckbox = (field: keyof CheckBoxFields) => {
    setCheckBoxValue((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleKycStatus = async (
    status: "APPROVED" | "REJECTED",
    reason?: string
  ) => {
    if (status === "APPROVED") setApproveLoading(true);
    if (status === "REJECTED") setRejectLoading(true);

    const formData = new FormData();
    formData.append("user_id", `${params?.partner_id}`);
    formData.append("user_status", status);
    formData.append("kyc_image", JSON.stringify(checkBoxValue));
    if (status === "REJECTED" && reason) {
      formData.append("reason", reason);
    }

    const response = await handleAproveForm(formData);

    if (response?.status === "success") {
      toast.success(response.message);
      setCheckBoxValue(defaultCheckboxes);
      setAdminWalletChange(new Date().toString());
      router.refresh();
    } else {
      toast.error(response?.message || "Something went wrong");
    }

    setApproveLoading(false);
    setRejectLoading(false);
  };

  const handleApprove = () => handleKycStatus("APPROVED");

  const onSubmit: SubmitHandler<FieldValues> = (data) => {
    handleKycStatus("REJECTED", data.reason);
  };

  const handleReKyc = async () => {
    setReKycLoading(true);
    const formData = new FormData();
    formData.append("user_id", `${params?.partner_id}`);
    formData.append("is_re_kyc", "true");

    const response = await handleAproveForm(formData);

    if (response?.status === "success") {
      toast.success(response.message);
      setAdminWalletChange(new Date().toString());
      setReKycLoading(false);
      setCheckBoxValue(defaultCheckboxes);
      router.refresh();
    } else {
      toast.error(response?.message || "Something went wrong");
      setReKycLoading(false);
    }
  };

  useEffect(() => {
    // if (KycInfoById && KycInfoById?.user_status === "APPROVED") {
    const docImages =
      (KycInfoById?.images_status as unknown as Record<string, boolean>) || {};
    const docImagesKeys = Object.keys(docImages);
    docImagesKeys.forEach((key) => {
      if (docImages[key]) {
        setCheckBoxValue((prev) => ({ ...prev, [key]: true }));
      }
    });
    // }

    if (KycInfoById && KycInfoById.reason) {
      setValue("reason", KycInfoById.reason);
    } else {
      setValue("reason", "");
    }
  }, [KycInfoById]);

  return (
    <div className="col-span-3 w-full h-full">
      <h1 className="font-semibold text-font14 p-2 text-textColor border-b border-grayBorder bg-TableHeader">
        KYC Verification
      </h1>

      {[
        { label: "Aadhaar Image (Front)", field: "front_aadhaar_image" },
        { label: "Aadhaar Image (Back)", field: "back_aadhaar_image" },
        { label: "Lock PAN Card Photo", field: "pan_card_image" },
        { label: "Passbook / Cheque", field: "passbook_cheque_image" },
        { label: "Shop (front)", field: "shop_image" },
        { label: "Selfie with Upline", field: "upline_image" },
        { label: "Update Profile Name", field: "profile_image" },
      ].map(({ label, field }) => (
        <CheckBoxItem
          key={field}
          label={label}
          field={field as keyof CheckBoxFields}
          checked={checkBoxValue[field as keyof CheckBoxFields]}
          onChange={toggleCheckbox}
          disabled={
            approveLoading ||
            KycInfoById?.user_status === "APPROVED" ||
            rejectLoading ||
            KycInfoById?.doc_images === null
          }
        />
      ))}

      {KycInfoById?.user_status !== "APPROVED" && (
        <>
          <button
            type="button"
            className="p-2 text-font14 capitalize text-cyan underline underline-offset-2 cursor-pointer"
            onClick={() =>
              setCheckBoxValue({
                front_aadhaar_image: true,
                back_aadhaar_image: true,
                pan_card_image: true,
                passbook_cheque_image: true,
                shop_image: true,
                upline_image: true,
                profile_image: true,
              })
            }
          >
            select all
          </button>
        </>
      )}

      {KycInfoById?.user_status !== "APPROVED" && (
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="border-b border-grayBorder">
            <h1 className="font-semibold text-font14 p-2 bg-line-light-bg border-y border-grayBorder bg-TableHeader">
              Admin Remark
            </h1>
            <div className="p-2">
              <textarea
                {...register("reason")}
                className="border-grayBorder text-font14 text-textColor border px-3 py-[7px] w-full rounded focus:outline-none placeholder:text-placeholder"
                rows={3}
                placeholder="Enter reason for rejection"
              />
              {errors.reason && (
                <p className="text-red-500 text-sm">
                  {errors.reason.message as string}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2 p-2 w-full">
            {Object.values(checkBoxValue).every((value) => value) && (
              <button
                type="button"
                className="btn-red w-full !bg-greenBlueish"
                onClick={handleApprove}
                disabled={approveLoading || isSubmitting}
              >
                {approveLoading ? "Approving..." : "Approve"}
              </button>
            )}
            <button
              type="submit"
              className="btn-red w-full !bg-err"
              disabled={rejectLoading || isSubmitting}
            >
              {rejectLoading || isSubmitting ? "Rejecting..." : "Reject"}
            </button>
          </div>
        </form>
      )}
      {KycInfoById?.user_status === "APPROVED" && (
        <div className="p-2">
          <button
            type="button"
            className="btn-red w-full "
            onClick={handleReKyc}
            disabled={reKycLoading}
          >
            {reKycLoading ? <ButtonLoader /> : "Re-KYC"}
          </button>
        </div>
      )}
    </div>
  );
};

export default ApproveRejectPart;

// "use client";
// import InputCheckBox from "@/component/FormField/InputCheckBox";
// import TextArea from "@/component/FormField/TextArea";
// import React from "react";
// const lock = [
//   { checkLabel: "Lock Aadhar, PAN & Registered Name" },
//   { checkLabel: "Aadhaar Image (Front)" },
//   { checkLabel: "Passbook / Cheque" },
//   { checkLabel: "Selfie with Upline" },
//   { checkLabel: "Update Profile Name" },
//   { checkLabel: "shop (front)" },
//   { checkLabel: "Lock PAN Card Photo" },
//   { checkLabel: "Aadhaar Image (Back)" },
// ];
// const ApproveRejectPart = () => {
//   return (
//     <div className="w-full">
//       <div className="grid grid-cols-12">
//         <div className="col-span-full md:col-span-6 lg:col-span-full">
//           <div className="w-full">
//             <div className="w-full bg-lineColor px-3 py-2">
//               <p className="text-textColor text-font15 font-medium capitalize">
//                 Lock Options
//               </p>
//             </div>
//             <div className="w-full px-3 py-3">
//               {lock.map((item, index) => (
//                 <InputCheckBox
//                   checkLabel={item.checkLabel}
//                   ClassName="!mt-0 !mb-2"
//                   key={index}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//         <div className="col-span-full md:col-span-6 lg:col-span-full border-0 lg:border-0 md:border-s border-lineColor">
//           <div className="w-full">
//             <div className="w-full bg-lineColor px-3 py-2">
//               <p className="text-textColor text-font15 font-medium capitalize">
//                 Admin Remark
//               </p>
//             </div>
//             <div className="w-full px-3 py-2">
//               <TextArea
//                 InputName="remark"
//                 placeholder="enter remark"
//                 ClassName="!mb-1"
//               />
//               <div className="grid grid-cols-2 gap-x-4">
//                 <button type="button" className="redBtn">
//                   Clear
//                 </button>
//                 <button type="button" className="redBtn">
//                   Remark
//                 </button>
//               </div>
//             </div>
//           </div>
//           <div className="w-full border-t border-lineColor p-3">
//             <button
//               type="button"
//               className="bg-[#34C759] cursor-pointer px-4 py-2 rounded-[3px] text-white uppercase text-font14 w-full font-medium hover:bg-textColor transition-all duration-300 ease-in mb-3"
//             >
//               Approve
//             </button>
//             <button
//               type="button"
//               className="bg-[#FF3B30] cursor-pointer px-4 py-2 rounded-[3px] text-white uppercase text-font14 w-full font-medium hover:bg-textColor transition-all duration-300 ease-in"
//             >
//               Reject
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ApproveRejectPart;
