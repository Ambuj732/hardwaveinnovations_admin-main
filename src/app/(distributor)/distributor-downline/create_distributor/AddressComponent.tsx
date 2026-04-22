// import { DistributorContext } from "@/context/DistributorContext";
import React, { useEffect } from "react";
import { useFormContext } from "react-hook-form";
import FormInputSelect from "../../_DistComponents/forminputs/FormInputSelect";
import useGetStateData from "@/hooks/DistributorHooks/useGetStateData";
import useGetCityData from "@/hooks/DistributorHooks/useGetCityData";
import FormTextarea from "../../_DistComponents/forminputs/FormTextarea";
import FormNumber from "../../_DistComponents/forminputs/FormNumber";

const AddressComponent = () => {
  // const { DistributorVerifyOtpData } = DistributorContext();

  const {
    setValue,
    control,
    register,
    watch,
    resetField,
    formState: { errors },
  } = useFormContext();

  const { state_id } = watch();

  const { allData: stateData } = useGetStateData({
    URL: "control_panel/states/",
    label: "state_name",
    value: "state_name",
  });

  const { allData: cityData, setSearchCity } = useGetCityData({
    URL: "control_panel/city/",
    payload: {
      state_name: state_id,
      page_size: 100,
      page_number: 1,
    },
    refresh: state_id,
    label: "city_name",
    value: "city_name",
  });

  useEffect(() => {
    if (state_id) {
      resetField("city_id");
    }
  }, [state_id]);

  return (
    <div className="col-span-full grid gap-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-3">
      <FormTextarea
        textAreaLable="Address"
        textAreaname="address"
        register={register}
        errors={errors}
        mandatory={true}
      />
      <FormInputSelect
        options={stateData}
        name="state_id"
        control={control}
        errors={errors}
        setValue={setValue}
        selectLabel="State"
        setSelectSearchValue={() => {}}
        mandatory
      />
      <FormInputSelect
        options={cityData}
        name="city_id"
        control={control}
        errors={errors}
        setValue={setValue}
        selectLabel="City"
        setSelectSearchValue={setSearchCity}
        mandatory
      />

      <FormNumber
        inputLable="Pincode"
        inputname="pincode"
        register={register}
        mandatory={true}
        errors={errors}
      />

      {/* <h1 className="col-span-full font-semibold text-[18px] uppercase ">
        Address
      </h1>
      <>
        <div>
          <p className="text-[13px] mb-1 relative w-fit">Address</p>
          <textarea
            className="form-control rounded-md !py-[10px] disabled:bg-gray-200 "
            value={
              (DistributorVerifyOtpData?.isInfoSubmitClicked as boolean)
                ? (DistributorVerifyOtpData?.address as string)
                : ""
            }
            placeholder="Address"
            disabled
          />
        </div>
      </> */}

      {/* <>
      {DistributorVerifyOtpData?.existing_state ? (
          <div>
            <p className="text-[13px] mb-1 relative w-fit">State</p>
            <input
              type="text"
              className="form-control rounded-md !py-[10px] disabled:bg-gray-200"
              value={
                (DistributorVerifyOtpData?.isInfoSubmitClicked as boolean)
                  ? (DistributorVerifyOtpData?.state as string)
                  : ""
              }
              placeholder="State"
              disabled
            />
          </div>
        ) : (
          <> */}

      {/* </>
        )}
      </>

      <> */}
      {/* {DistributorVerifyOtpData?.existing_city ? (
          <div>
            <p className="text-[13px] mb-1 relative w-fit">City</p>
            <input
              type="text"
              className="form-control rounded-md !py-[10px] disabled:bg-gray-200"
              value={
                (DistributorVerifyOtpData?.isInfoSubmitClicked as boolean)
                  ? (DistributorVerifyOtpData?.city as string)
                  : ""
              }
              placeholder="City"
              disabled
            />
          </div>
        ) : (
          <> */}

      {/* </>
        )}
      </>

      <>
        <div>
          <p className="text-[13px] mb-1 relative w-fit">Pincode</p>
          <input
            type="text"
            className="form-control rounded-md !py-[10px] disabled:bg-gray-200"
            value={
              (DistributorVerifyOtpData?.isInfoSubmitClicked as boolean)
                ? (DistributorVerifyOtpData?.pincode as string)
                : ""
            }
            placeholder="Pincode"
            disabled
          />
        </div>
      </> */}
    </div>
  );
};

export default AddressComponent;
