import basket from "@/img/basket.png";
import Image from "next/image";
import { useState } from "react";
import { useFormContext } from "react-hook-form";
import FormInputText from "../../_AdminComponent/admin_forminputs/FormInputText";
import FormNumber from "../../_AdminComponent/admin_forminputs/FormNumber";
import FormTextarea from "../../_AdminComponent/admin_forminputs/FormTextarea";
import VerifyContactDetail from "./VerifyContactDetail";
import VerifyDocumentsDetails from "./VerifyDocumentsDetails";
import useAdminGetStateData from "@/hooks/AdminHooks/useAdminGetStateData";
import useAdminGetCityData from "@/hooks/AdminHooks/useAdminGetCityData";
import FormInputSelect from "../../_AdminComponent/admin_forminputs/FormInputSelect";

const OnboardingForm = ({
  panDetails,
  setPanDetails,
}: {
  panDetails: Record<string, string>;
  setPanDetails: React.Dispatch<React.SetStateAction<Record<string, string>>>;
}) => {
  const [emailVerified, setEmailVerified] = useState(false);
  const [contactVerified, setContactVerified] = useState(false);

  const { register, watch, control, setValue, formState: { errors } } = useFormContext();

  const { allData: stateData } = useAdminGetStateData({
    URL: "control_panel/states/",
    refresh: "",
    label: "state_name",
    value: "state_name",
  });
  const state = watch("state");

  const { allData: cityData, setSearchCity } = useAdminGetCityData({
    URL: "control_panel/city/",
    payload: {
      state_name: state,
    },
    refresh: state,
    label: "city_name",
    value: "city_name",
  });
  return (
    <>
      <div className="w-full">
        <div className="grid lg:grid-cols-12 gap-x-3 items-center">
          <div className="lg:col-span-12 xl:col-span-4">
            <div className="w-full flex items-center gap-x-3 xl:border-e-2 border-redColor mb-4 xl:mb-0">
              <div className="w-[45px] h-[45px] border border-lineColor bg-grayColor/80 flex items-center justify-center rounded-sm">
                <Image
                  src={basket}
                  width={0}
                  height={0}
                  alt=""
                  className="size-6"
                />
              </div>
              <div className="relative">
                <p className="text-font14 font-normal text-redColor">
                  Selected Category
                </p>
                <h4 className="text-textColor text-font18 font-semibold capitalize">
                  Super Distributor
                </h4>
              </div>
            </div>
          </div>

          {/* mobile number and email */}
          <div className="lg:col-span-12 xl:col-span-8">
            <div className="grid md:grid-cols-2 gap-x-3">

              <VerifyContactDetail
                emailVerified={emailVerified}
                setEmailVerified={setEmailVerified}
                contactVerified={contactVerified}
                setContactVerified={setContactVerified}
              />
            </div>
          </div>

          {/* <div className="lg:col-span-6 xl:col-span-4">
            <InputButton
              type="text"
              label="Aadhaar Number"
              placeholder="enter Aadhaar Number"
              InputName="aadhar_number"
              mandatory={true}
            />
          </div>
          <div className="lg:col-span-6 xl:col-span-4">
            <InputButton
              type="text"
              label="pan Number"
              placeholder="enter pan Number"
              InputName="pan_number"
              mandatory={true}
            />
          </div> */}
        </div>
      </div>
      <h5 className="text-font18 font-semibold text-textColor mb-1">
        Personal Details
      </h5>
      <p className="text-font14 text-textColor font-normal">
        Please provide the following personal details to onboard a new
        distributor.
      </p>
      <div className="w-full mt-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-3">
          <div className="md:col-span-full lg:col-span-2">
            <FormInputText
              inputLable="name"
              inputname="name"
              register={register}
              errors={errors}
              mandatory={true}

            />
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-3">

          <VerifyDocumentsDetails
            contactVerified={contactVerified}
            emailVerified={emailVerified}
            panDetails={panDetails}
            setPanDetails={setPanDetails}
          />
          <FormTextarea
            textAreaname="address"
            textAreaLable="Address"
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
            setSelectSearchValue={() => { }}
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


          <FormNumber
            inputname="zip_code"
            inputLable="Zip Code"
            register={register}
            errors={errors}
            mandatory={true}
          />
          {/* <InputButton
            type="email"
            label="Email"
            placeholder="enter email"
            InputName="email"
            mandatory={true}
          />
          <InputButton
            type="number"
            label="contact Number"
            placeholder="Enter contact Number"
            InputName="email"
            mandatory={true}
          />
          <InputTable
            type="number"
            label="Alternate Number"
            placeholder="Enter Alternate Number"
            InputName="email"
            mandatory={true}
          /> */}
          {/* <SelectInput
            option={options}
            label="State"
            placeholder="Select State"
            InputName="state"
            mandatory={true}
          />
          <SelectInput
            option={options}
            label="City"
            placeholder="Select City"
            InputName="city"
            mandatory={true}
          />
          <InputTable
            type="number"
            label="Zip Code"
            placeholder="Enter Zip Code"
            InputName="zipcode"
          /> */}
        </div>
      </div>
    </>
  );
};

export default OnboardingForm;
