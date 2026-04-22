import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { AiOutlineInfo } from "react-icons/ai";
import { useFormContext } from "react-hook-form";
import { DistributorContext } from "@/context/DistributorContext";
import ModalWrapper from "@/components/modal/ModalWrapper";
import FormInputVerifyDt from "../../_DistComponents/forminputs/FormInputVerifyDt";
import { handleVerifyPancardService } from "@/apis/distributorApis/DownlineServices";
import { EmptyDataCheck } from "@/lib/utils";

const FetchPancardComponent = ({ dhCategory }: { dhCategory: string }) => {
  const {
    watch,
    register,
    formState: { errors },
  } = useFormContext();

  const { pan_card, aadhaar_card } = watch();
  const [isLoading, setIsLoading] = useState(false);
  const {
    DistributorPancardData,
    VerifyEmailDistributor,
    VerifyPhoneNumberDistributor,
    setDistributorPancardData,
  } = DistributorContext();
  // const [ErrorMessage, setErrorMessage] = useState({
  //     message: ""
  // })

  const [PancardInfoToggle, setPancardInfoToggle] = useState(false);

  const handleVerifyAadharCard = async () => {
    setIsLoading(true);

    const formdata = new FormData();
    formdata.append("pan_card", pan_card);
    formdata.append(
      "dh_id",
      dhCategory === "SUPER DISTRIBUTOR"
        ? "1"
        : dhCategory === "MASTER DISTRIBUTOR"
        ? "2"
        : "3"
    );

    const response = await handleVerifyPancardService(formdata);

    if (response?.status === "success") {
      toast.success(response.message);
      setDistributorPancardData({
        ...response?.data,
        pan_verified: true,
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

  useEffect(() => {
    if (DistributorPancardData?.pan_verified) {
      setPancardInfoToggle(true);
    }
  }, [DistributorPancardData?.pan_verified]);

  const isPancardAndAadhaarVerified =
    Number(
      (
        DistributorPancardData?.result as Record<string, string>
      )?.aadhaar_number?.slice(-4)
    ) === Number(aadhaar_card?.slice(-4));

  return (
    <div className="relative">
      {PancardInfoToggle && (
        <ModalWrapper
          model={PancardInfoToggle}
          modeltitle="Pan card Info"
          handleClose={() => {
            setPancardInfoToggle(false);
          }}
          className="w-[600px]"
        >
          <div>
            <div className="p-3 space-y-2">
              <div className="flex justify-start items-start gap-3 ">
                <h1 className="font-medium min-w-[180px]">DATE OF BIRTH:</h1>
                <p className="text-sm">
                  {EmptyDataCheck(
                    (DistributorPancardData?.result as Record<string, unknown>)
                      ?.dob
                  )}
                </p>
              </div>
              <div className="flex justify-start items-start gap-3 ">
                <h1 className="font-medium min-w-[180px]">NAME AS PER PAN:</h1>
                <p className="text-sm">
                  {EmptyDataCheck(
                    (DistributorPancardData?.result as Record<string, unknown>)
                      ?.fullname
                  )}
                </p>
              </div>

              <div className="flex justify-start items-start gap-3 ">
                <h1 className="font-medium min-w-[180px]">AADHAAR NUMBER:</h1>
                <p className="text-sm">{aadhaar_card}</p>
              </div>
              <div className="flex justify-start items-start gap-3 ">
                <h1 className="font-medium min-w-[180px]">PAN NUMBER:</h1>
                <p className="text-sm">{pan_card}</p>
              </div>
              <div className="flex justify-start items-start gap-3 ">
                <h1 className="font-medium min-w-[180px]">GENDER:</h1>
                <p className="text-sm">
                  {EmptyDataCheck(
                    (DistributorPancardData?.result as Record<string, unknown>)
                      ?.gender
                  )}
                </p>
              </div>
              <div className="flex justify-start items-start gap-3 ">
                <h1 className="font-medium min-w-[180px]">
                  IS AADHAAR LINKED:
                </h1>
                <p className="text-sm">
                  {(DistributorPancardData?.result as Record<string, unknown>)
                    ?.aadhaar_linked
                    ? "Yes"
                    : "No"}
                </p>
              </div>
            </div>
          </div>
        </ModalWrapper>
      )}

      {DistributorPancardData &&
        (DistributorPancardData?.pan_verified as boolean) && (
          <div className="border border-darkBlue flex rounded-full w-fit absolute right-0">
            <AiOutlineInfo
              className="text-darkBlue cursor-pointer"
              onClick={() => setPancardInfoToggle(true)}
            />
          </div>
        )}

      <FormInputVerifyDt
        label="PAN Number"
        name="pan_card"
        register={register}
        mandatory={true}
        errors={errors}
        btnName="fetch"
        handleBtnClick={handleVerifyAadharCard}
        isLoading={isLoading}
        disabled={
          !aadhaar_card ||
          Number(
            (
              DistributorPancardData?.result as Record<string, string>
            )?.aadhaar_number?.slice(-4)
          ) === Number(aadhaar_card?.slice(-4))
        }
        // isButton={Number(DistributorPancardData?.aadhaar_number?.slice(-4)) === Number(aadhaar_card?.slice(-4))}
        isButton={
          !(
            VerifyEmailDistributor?.isEmailVerified &&
            VerifyPhoneNumberDistributor?.isPhoneVerified &&
            Number(
              (
                DistributorPancardData?.result as Record<string, string>
              )?.aadhaar_number?.slice(-4)
            ) !== Number(aadhaar_card?.slice(-4))
          )
        }
        isLinked={
          Number(
            (
              DistributorPancardData?.result as Record<string, string>
            )?.aadhaar_number?.slice(-4)
          ) === Number(aadhaar_card?.slice(-4))
        }
      />

      {!errors.pan_card && Object.keys(DistributorPancardData).length > 0 && (
        <span className="text-lightRed text-xs">
          {isPancardAndAadhaarVerified ? (
            <span className="!text-greenColor">
              Aadhaar and PAN card are linked
            </span>
          ) : (
            "Aadhaar and PAN belong to different users"
          )}
        </span>
      )}
    </div>
  );
};

export default FetchPancardComponent;
