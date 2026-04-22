"use client";
import ImageUpload from "@/component/ImageUpload";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  FieldValues,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import * as yup from "yup";
import { AdminSchema } from "./_NewOnbordingComponent/Schema";
import BoardingHeader from "./BoardingHeader";
import OnboardingForm from "./OnboardingForm";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { handelAddPartner } from "@/apis/adminApis/users/AddusersApis";

type inputs = yup.InferType<typeof AdminSchema>;

const NewOnboardingPage = () => {
  const router = useRouter();

  const [panDetails, setPanDetails] = useState<Record<string, string>>({});

  const method = useForm<inputs>({
    mode: "all",
    resolver: yupResolver(AdminSchema),
  });

  const { watch, handleSubmit } = method;

  const [image, setImage] = useState<File | null>(null);

  const { aadhar_number } = watch();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    if (
      !(panDetails?.result as unknown as { first_name: string })?.first_name
    ) {
      toast.error("PAN verification is required");
      return;
    }
    if (
      Number(
        (
          panDetails?.result as unknown as { aadhaar_number: string }
        )?.aadhaar_number.slice(-4)
      ) !== Number((aadhar_number as string)?.slice(-4)) &&
      panDetails
    ) {
      toast.error("Aadhaar and Pancard are not linked.");
      return;
    }

    const formData = new FormData();
    if (image) {
      formData.append("profile_image", image);
    }

    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("contact_no", data.contact_no);
    formData.append("alternate_contact_no", data.alternate_contact_no);
    formData.append("aadhaar_card", data.aadhar_number);
    formData.append("partner_category", data.partner_category || "1");
    formData.append("pan_card", data.pan_card.trim().toUpperCase());
    formData.append("address", data.address);
    formData.append("state", data.state);
    formData.append("city", data.city);
    formData.append("zip_code", data.zip_code);
    formData.append("pan_response", JSON.stringify(panDetails));

    const response = await handelAddPartner(formData);
    if (response?.status === "success") {
      toast.success(response?.message);
      router.push("/admin-users");
      // reset();
    } else {
      toast.error(response?.message);
    }
  };

  return (
    <div className="w-full h-full">
      <FormProvider {...method}>
        <form className="w-full h-full" onSubmit={handleSubmit(onSubmit)}>
          <BoardingHeader />
          <div className="overflow-auto h-[calc(100%-59px)] shadow-inner horizontal-scroll relative">
            <div className="grid grid-cols-12 h-full divide-x divide-lineColor">
              <div className="col-span-full md:col-span-7 lg:col-span-8 h-full">
                <div className="h-full w-full border-t md:border-t-0 md:border-e border-lineColor px-3 py-3">
                  <OnboardingForm
                    panDetails={panDetails}
                    setPanDetails={setPanDetails}
                  />
                </div>
              </div>
              <div className="col-span-full md:col-span-5 lg:col-span-4">
                <div className="h-full w-full">
                  <ImageUpload image={image} setImage={setImage} />
                  {/* <ImageUpload imageLabel="selfie with upline" /> */}
                </div>
              </div>
            </div>
          </div>
        </form>
      </FormProvider>
    </div>
  );
};

export default NewOnboardingPage;
