"use client";
import { handleDistributorService } from "@/apis/distributorApis/DownlineServices";
import { ModalButton } from "@/components/Buttons/ModalButton";
import { DistributorContext } from "@/context/DistributorContext";
import useDistributorAllGetData from "@/hooks/DistributorHooks/useDistributorAllGetData";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  FieldValues,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";
import FormInputText from "../../_DistComponents/forminputs/FormInputText";
import AddressComponent from "./AddressComponent";
import FetchPancardComponent from "./FetchPancardComponent";
import ImageUploader from "./ImageUploader";
import SelectDownlineComponent from "./SelectDownlineComponent";
import VerifyAadharComponent from "./VerifyAadharComponent";
import VerifyEmailComponent from "./VerifyEmailComponent";
import VerifyPhonenumberComponent from "./VerifyPhonenumberComponent";
import DistributorMaincontent from "../../_DistComponents/distributorlayouts/MainPage.tsx/DistributorMaincontent";
import DistributorPageHeader from "../../_DistComponents/distributorlayouts/MainPage.tsx/DistributorPageHeader";

interface DistributorSchema {
  aadhaar_card: string;
  pan_card: string;
  email: string;
  contact_no: string;
  alternate_contact_no: string;
  state_id?: yup.Maybe<string>;
  city_id?: yup.Maybe<string>;
  partner_category?: yup.Maybe<number>;
}

const DIST_SCHEMA: yup.ObjectSchema<DistributorSchema> = yup.object().shape({
  name: yup.string().required("Please enter name"),
  aadhaar_card: yup
    .string()
    .required("Please enter aadhaar card number")
    .length(12, "Aadhaar card number must be 12 digits")
    .matches(/^[2-9]\d{11}$/, "Please enter valid aadhaar card number"),

  pan_card: yup
    .string()
    .required("Please enter pan card number")
    .length(10, "Pan card number must be 10 digits")
    .matches(
      /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
      "Please enter valid pan card number"
    ),

  // name: yup.string().required("Please enter name"),
  email: yup
    .string()
    .required("Please enter an email address")
    .email("Email must be a valid email address"),

  contact_no: yup
    .string()
    .required("Please enter contact number")
    .matches(/^[6-9]\d{9}$/, "Please enter valid contact number"),
  alternate_contact_no: yup
    .string()
    .required("Please enter alternate contact number")
    .matches(/^[6-9]\d{9}$/, "Please enter valid alternate contact number"),
  state_id: yup.string().required("Please select state"),
  city_id: yup.string().required("Please select city"),

  address: yup.string().required("Please enter address"),
  pincode: yup
    .string()
    .length(6, "Pincode must be 6 digits")
    .matches(/^[0-9]\d{5}$/, "Must be only digits"),
  partner_category: yup.number().required("Please select partner category"),
  // parent_user: yup.number(),
});

type Inputs = yup.InferType<typeof DIST_SCHEMA>;

const CreateDistributor = () => {
  const router = useRouter();

  const { allData } = useDistributorAllGetData({
    URL: "admin_hub/profile/user-profile/",
  });

  const dhCategory = allData?.partner_category;

  const [profileImage, setProfileImage] = useState<File | null>(null);

  const {
    DistributorPancardData,
    // DistributorVerifyOtpData,
    setDistributorPancardData,
    setVerifyEmailDistributor,
    setVerifyPhoneNumberDistributor,
    setDistributorVerifyOtpData,
  } = DistributorContext();

  const methods = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(DIST_SCHEMA),
  });

  const {
    handleSubmit,
    watch,
    register,
    reset,
    formState: { errors, isSubmitting },
  } = methods;

  const { partner_category, aadhaar_card } = watch();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    if (
      Number(
        (
          DistributorPancardData?.result as { aadhaar_number: string }
        )?.aadhaar_number?.slice(-4)
      ) !== Number(aadhaar_card?.slice(-4))
    ) {
      toast.error("Aadhaar is not matched.");
      return;
    }

    if (
      !(DistributorPancardData?.result as { aadhaar_linked: boolean })
        ?.aadhaar_linked
    ) {
      toast.error("Aadhaar and Pancard are not linked.");
      return;
    }

    // if (!DistributorVerifyOtpData?.aadhar_verified) {
    //   toast.error("Aadhaar verification is required");
    //   return;
    // }

    if (!DistributorPancardData?.pan_verified) {
      toast.error("PAN card verification is required");
      return;
    }

    const formdata = new FormData();

    for (const key in data) {
      if (data.hasOwnProperty(key)) {
        // if (key !== "partner_category") {
        formdata.append(key, data[key]);
        // }
      }
    }

    formdata.append("name", data?.name as string);

    formdata.append("pan_response", JSON.stringify(DistributorPancardData));
    formdata.append("address", data?.address as string);
    formdata.append("city", data?.city_id);
    formdata.append("state", data?.state_id);
    formdata.append("zip_code", data?.pincode as string);
    formdata.append("profile_image", profileImage || "");

    const response = await handleDistributorService(formdata);

    if (response?.status === "success") {
      toast.success(response.message);
      router.push("/distributor-downline");
      setDistributorVerifyOtpData({});
      setDistributorPancardData({});
      setVerifyPhoneNumberDistributor({});
      setVerifyEmailDistributor({});
      reset();
    } else {
      toast.error(response?.message);
    }
  };

  const handleFileChange = (file: File | null) => {
    setProfileImage(file);
  };

  return (
    <>
      <DistributorMaincontent>
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)} className="h-full">
            <DistributorPageHeader
              largeTitle="Create Downline"
              smallTitle={["Distributor", "Create Downline"]}
            >
              <div className="flex justify-end gap-2">
                <ModalButton
                  isSubmitting={isSubmitting}
                  handleClose={() => {
                    router.push("/distributor-downline");
                    setDistributorVerifyOtpData({});
                    setDistributorPancardData({});
                    setVerifyPhoneNumberDistributor({});
                    setVerifyEmailDistributor({});
                  }}
                />
              </div>
            </DistributorPageHeader>
            <div className="h-[calc(100%-65px)]  overflow-y-auto horizontal-scroll p-3">
              <SelectDownlineComponent />

              <div className=" py-3">
                {Number(partner_category) >= 0 && (
                  <>
                    <h1 className="col-span-full font-semibold text-font16 uppercase">
                      Personal Details
                    </h1>
                    <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                      <VerifyPhonenumberComponent />
                      <VerifyEmailComponent />
                      <VerifyAadharComponent />
                      <FetchPancardComponent
                        dhCategory={dhCategory as string}
                      />

                      <FormInputText
                        inputLable="name"
                        inputname="name"
                        register={register}
                        mandatory={true}
                        errors={errors}
                        // disabled={}
                      />

                      <FormInputText
                        inputLable="Alternate Number"
                        inputname="alternate_contact_no"
                        register={register}
                        mandatory={true}
                        errors={errors}
                      />

                      <AddressComponent />

                      <ImageUploader
                        class1="button-dist"
                        file={profileImage}
                        label="Selfie With Upline "
                        onFileChange={handleFileChange}
                        handleRemoveImage={() => {
                          setProfileImage(null);
                        }}
                        mandatory={false}
                      />
                    </div>
                  </>
                )}
              </div>
            </div>
          </form>
        </FormProvider>
      </DistributorMaincontent>
    </>
  );
};

export default CreateDistributor;
