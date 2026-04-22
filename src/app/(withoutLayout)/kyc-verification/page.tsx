"use client";
import { handleLoginKyc } from "@/apis/authApis/LoginApis";
import LoginInfo from "@/component/LoginInfo";
import BackToLogin from "@/components/Buttons/BackToLogin";
import { LoginButton } from "@/components/Buttons/LoginButton";
import useAdminGetCityData from "@/hooks/AdminHooks/useAdminGetCityData";
import useAdminGetStateData from "@/hooks/AdminHooks/useAdminGetStateData";
import useLocation from "@/hooks/extraHooks/useLocation";
import logo from "@/img/logo.svg";
import { yupResolver } from "@hookform/resolvers/yup";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FaCircleChevronRight } from "react-icons/fa6";
import * as yup from "yup";
import FormInputFile from "../_logincomponents/inputfields/FormInputFile";
import FormInputSelect from "../_logincomponents/inputfields/FormInputSelect";
import FormInputText from "../_logincomponents/inputfields/FormInputText";

const MAX_UPLOAD_SIZE = 1024 * 500; // 500 KB

interface kycType {
  front_aadhaar_image?: yup.Maybe<FileList>;
  back_aadhaar_image?: yup.Maybe<FileList>;
  pan_card_image?: yup.Maybe<FileList>;
  profile_image?: yup.Maybe<FileList>;
  passbook_cheque_image?: yup.Maybe<FileList>;
  upline_image?: yup.Maybe<FileList>;
  shop_image?: yup.Maybe<FileList>;
  shop_name: string;
  shop_address: string;
  pin_code: string;
  email: string;
  state: string;
  city: string;
  gst_no?: yup.Maybe<string>;
  business_type?: yup.Maybe<string>;
}

const KycSchema: yup.ObjectSchema<kycType> = yup.object().shape({
  front_aadhaar_image: yup
    .mixed<FileList>()
    .required("Please upload front aadhaar image")
    .test(
      "fileSize",
      "File size must be less than 10MB",
      (file) => !file || (file && file[0] && file[0].size <= MAX_UPLOAD_SIZE)
    )
    .optional(),
  back_aadhaar_image: yup
    .mixed<FileList>()
    .required("Please upload back aadhaar image")
    .test("fileSize", "File size must be less than 500KB", (file) => {
      return !file || (file[0] && file[0].size <= MAX_UPLOAD_SIZE);
    }),
  pan_card_image: yup
    .mixed<FileList>()
    .required("Please upload pan card image")
    .test("fileSize", "File size must be less than 500KB", (file) => {
      return !file || (file[0] && file[0].size <= MAX_UPLOAD_SIZE);
    }),
  profile_image: yup
    .mixed<FileList>()
    .required("Please upload profile image")
    .test("fileSize", "File size must be less than 500KB", (file) => {
      return !file || (file[0] && file[0].size <= MAX_UPLOAD_SIZE);
    }),
  passbook_cheque_image: yup
    .mixed<FileList>()
    .required("Please upload passbook image")
    .test("fileSize", "File size must be less than 500KB", (file) => {
      return !file || (file[0] && file[0].size <= MAX_UPLOAD_SIZE);
    }),
  upline_image: yup
    .mixed<FileList>()
    .required("Please upload selfie image")
    .test("fileSize", "File size must be less than 500KB", (file) => {
      return !file || (file[0] && file[0].size <= MAX_UPLOAD_SIZE);
    }),
  shop_image: yup
    .mixed<FileList>()
    .required("Please upload shop image")
    .test("fileSize", "File size must be less than 500KB", (file) => {
      return !file || (file[0] && file[0].size <= MAX_UPLOAD_SIZE);
    }),
  shop_name: yup.string().required("Please enter shop name"),
  shop_address: yup.string().required("Please enter shop address"),
  pin_code: yup.string().required("Please enter pincode"),
  email: yup.string().required("Please enter email"),
  state: yup.string().required("Please select state"),
  city: yup.string().required("Please select city"),
  gst_no: yup.string().notRequired(),
  business_type: yup.string().notRequired(),
});

type inputs = yup.InferType<typeof KycSchema>;

const KycPage = () => {
  const router = useRouter();
  const { position } = useLocation();
  const {
    register,
    handleSubmit,
    watch,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<inputs>({
    mode: "all",
    resolver: yupResolver(KycSchema),
  });

  const state_id = watch("state");

  const { allData: stateData } = useAdminGetStateData({
    URL: "control_panel/states/",
    refresh: "",
    label: "state_name",
    value: "state_id",
  });

  const { allData: cityData, setSearchCity } = useAdminGetCityData({
    URL: "control_panel/city/",
    payload: {
      state_id: state_id,
    },
    refresh: state_id,
    label: "city_name",
    value: "city_id",
  });

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    if (position.latitude === 0 && position.longitude === 0) {
      toast.error("Please get location");
      return;
    }

    const formData = new FormData();
    formData.append("front_aadhaar_image", data.front_aadhaar_image[0]);
    formData.append("back_aadhaar_image", data.back_aadhaar_image[0]);
    formData.append("pan_card_image", data.pan_card_image[0]);
    formData.append("profile_image", data.profile_image[0]);
    formData.append("passbook_cheque_image", data.passbook_cheque_image[0]);
    formData.append("upline_image", data.upline_image[0]);
    formData.append("shop_image", data.shop_image[0]);
    formData.append("shop_name", data.shop_name);
    formData.append("shop_address", data.shop_address);
    formData.append("pin_code", data.pin_code);
    formData.append("email", data.email);
    formData.append("state", data.state);
    formData.append("city", data.city);
    formData.append("current_location", JSON.stringify(position));
    formData.append("gst_no", data.gst_no);
    formData.append("business_type", data.business_type);
    formData.append("contact_no", `${localStorage.getItem("number")}`);

    const response = await handleLoginKyc(
      formData,
      "admin_hub/kyc/web/kyc-verified/"
    );

    // if (response?.st === "isforgot") {
    //   localStorage.clear();
    //   toast.success(response?.msg);
    //   router.push("/login");
    // }
    if (response?.st === "iskyc") {
      toast.success(`${response?.msg}`);
      router.push("/kyc-verification");
    } else {
      if (response?.st === true) {
        localStorage.removeItem("forgotPassword");
        localStorage.removeItem("isotp");
        localStorage.removeItem("number");
        toast.success(`${response?.msg}`);

        const role = response?.resData?.data?.user_role;
        if (role === "RETAILER") router.push("/retailer-dashboard");
        if (role === "DISTRIBUTOR") router.push("/distributor-dashboard");
        if (role === "ADMIN") router.push("/");
      } else if (response?.st === "fail") {
        toast.error(`${response?.msg}`);
      } else if (response?.st === "false") {
        toast.error(`${response?.msg}`);
      }
    }
  };

  return (
    <>
      <div className="bg-dark-bg container-login100 w-full min-h-screen flex flex-wrap justify-center items-center p-[15px]">
        <div className="wrap-login100 w-auto  overflow-hidden flex flex-wrap flex-row-reverse items-stretch">
          <div className="grid grid-cols-12 gap-x-4">
            <div className="col-span-full lg:col-span-7 hidden lg:block">
              <LoginInfo />
              {/* <div className="w-full mb-5">
                <Image
                  src={media}
                  width={0}
                  height={0}
                  alt="loginmainimg"
                  className="bg-cover h-full w-full"
                />
              </div>
              <div className="bg-darkBlue w-full px-5 py-4">
                <div className="flex justify-center text-center w-full max-w-[550px] mx-auto">
                  <div className="w-full">
                    <h1 className="text-[25px] font-bold text-white uppercase leading-[30px] mb-3">
                      Download PAY VARSHA Application
                    </h1>
                    <div className="flex justify-center items-center w-full gap-x-4 mb-3">
                      {/* <div>
                    <Image src={appstore} width={0} height={0} alt="" />
                  </div> *
                      <div className="flex gap-3 items-center">
                        <Image src={play} width={0} height={0} alt="" />
                        {/* <Image src={appstore} width={0} height={0} alt="" /> *
                      </div>
                    </div>
                    <h6 className="text-[13px] font-semibold text-white uppercase leading-[25px]">
                      Do not share login otp or password with anyone. pay varsha
                      employee will never ask you these details.
                    </h6>
                  </div>
                </div>
              </div> */}
            </div>

            {/* Login Form Section */}
            <div className="col-span-full lg:col-span-5 justify-center ">
              <div className="flex justify-center items-center w-full h-full ">
                <div className="bg-grayColor flex items-center p-4 lg:p-14 relative h-full w-full md:max-w-[500px]  rounded-[2px] lg:rounded-none  ">
                  <div className="w-full grid space-y-8 lg:space-y-0">
                    <div className="w-full text-redColor flex justify-end capitalize z-[10] absolute top-5  right-5 cursor-pointer">
                      <p
                        className="border border-redColor text-[10px] px-2 py-1 flex items-center gap-x-1 bg-white"
                        onClick={() =>
                          router.push("https://www.payvarsha.com/")
                        }
                      >
                        contact us <FaCircleChevronRight />
                      </p>
                    </div>
                    <div className="w-full lg:mt-0 mt-6">
                      <Image
                        src={logo}
                        width={0}
                        height={0}
                        alt=""
                        className="max-w-[240px] lg:max-w-[320px] w-full"
                      />
                      {/* <Image
                        src={vpback}
                        width={0}
                        height={0}
                        alt=""
                        className="max-w-[160px] lg:max-w-[250px] w-full absolute top-0 right-0"
                      /> */}
                    </div>

                    <div className="lg:py-[40px] ">
                      <h2 className="text-text-black gothambold text-[32px] md:text-[25px] font-black uppercase mb-2">
                        KYC Verification
                      </h2>

                      <form
                        className="mt-4 lg:mt-2 h-[320px] px-1 scrollBar overflow-auto"
                        onSubmit={handleSubmit(onSubmit)}
                      >
                        <FormInputFile
                          InputName="front_aadhaar_image"
                          label="front aadhaar image"
                          register={register}
                          errors={errors}
                          mandatory
                        />{" "}
                        <FormInputFile
                          InputName="back_aadhaar_image"
                          label="back aadhaar image"
                          register={register}
                          errors={errors}
                          mandatory
                        />{" "}
                        <FormInputFile
                          InputName="pan_card_image"
                          label="pan card image"
                          register={register}
                          errors={errors}
                          mandatory
                        />{" "}
                        <FormInputFile
                          InputName="profile_image"
                          label="profile image"
                          register={register}
                          errors={errors}
                          mandatory
                        />{" "}
                        <FormInputFile
                          InputName="passbook_cheque_image"
                          label="passbook cheque image"
                          register={register}
                          errors={errors}
                          mandatory
                        />{" "}
                        <FormInputFile
                          InputName="upline_image"
                          label="upline image"
                          register={register}
                          errors={errors}
                          mandatory
                        />{" "}
                        <FormInputFile
                          InputName="shop_image"
                          label="shop image"
                          register={register}
                          errors={errors}
                          mandatory
                        />
                        <FormInputText
                          inputLable="shop name"
                          inputname="shop_name"
                          register={register}
                          errors={errors}
                          mandatory={true}
                        />
                        <FormInputText
                          inputLable="shop address"
                          inputname="shop_address"
                          register={register}
                          errors={errors}
                          mandatory={true}
                        />
                        <FormInputText
                          inputLable="pin code"
                          inputname="pin_code"
                          register={register}
                          errors={errors}
                          mandatory={true}
                        />
                        <FormInputText
                          inputLable="email"
                          inputname="email"
                          register={register}
                          errors={errors}
                          mandatory={true}
                        />
                        <FormInputSelect
                          options={stateData}
                          name="state"
                          control={control}
                          errors={errors}
                          setValue={setValue}
                          selectLabel="State"
                          setSelectSearchValue={() => {}}
                          mandatory
                        />
                        <FormInputSelect
                          options={cityData}
                          name="city"
                          control={control}
                          errors={errors}
                          setValue={setValue}
                          selectLabel="City"
                          setSelectSearchValue={setSearchCity}
                          mandatory
                        />
                        <FormInputText
                          inputLable="gst number"
                          inputname="gst_no"
                          register={register}
                          errors={errors}
                          mandatory={false}
                        />{" "}
                        <FormInputText
                          inputLable="business type"
                          inputname="business_type"
                          register={register}
                          errors={errors}
                          mandatory={false}
                        />
                        <LoginButton
                          btnName="Submit"
                          isSubmitting={isSubmitting}
                        />
                      </form>
                      <BackToLogin />
                    </div>

                    <div className="w-full text-center justify-center flex items-center mb-6 lg:mb-0">
                      <p className="text-text-black text-[14px] font-normal">
                        © Copyright Pay Varsha Private Limited  All Rights
                        Reserved.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default KycPage;
