"use client";
import FormInputHandel from "@/app/(admin)/_AdminComponent/admin_forminputs/FormInputHandel";
import FormSelectHandel from "@/app/(admin)/_AdminComponent/admin_forminputs/FormSelectHandel";
import Image from "next/image";
import React from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import loader from "@/img/btnLoader.gif";

const ChargeRateTypeOption = [
  { value: "is_flat", label: "Fixed" },
  { value: "is_percent", label: "Percentage" },
];

interface ChargeItem {
  rate_type: string;
  minimum: string;
  maximum: string;
  rate: string;
  isAdded: boolean;
  isSlab?: boolean;
  dh_id?: string;
  name?: string;
}

interface SlabGroupItem {
  regular_rate: number;
  premium_rate: number;
  minimum: string;
  maximum: string;
  rate_type: string;
  rate: string;
  isAdded: boolean;
  dh_id?: string;
  name: string;
  charge_type?: string;
  commission_type?: string;
  effective_wallet?: string;
  hours?: string;
}

interface Props {
  model: boolean;
  setModel: React.Dispatch<React.SetStateAction<boolean>>;
  setChargeValue: React.Dispatch<React.SetStateAction<ChargeItem[]>>;
  ChargeValue: ChargeItem[];
  setSlabGroups: React.Dispatch<React.SetStateAction<SlabGroupItem[][]>>;
}

const SlabModal = ({
  model,
  setModel,
  setChargeValue,
  ChargeValue,
  setSlabGroups,
}: Props) => {
  const handleClose = () => {
    setChargeValue(
      (prevCharges: ChargeItem[]) => prevCharges.slice(0, -1) // Remove the last unsaved row
    );
    setModel(!model);
  };

  const {
    formState: { isSubmitting },
  } = useForm();

  const handleAdd = () => {
    const lastCharge = ChargeValue[ChargeValue.length - 1];

    if (
      !lastCharge?.rate_type ||
      !lastCharge?.minimum ||
      !lastCharge?.maximum ||
      (typeof lastCharge?.rate === "number" && lastCharge.rate < 0)
    ) {
      toast.error("Please fill in all the required fields.");
      return;
    }

    setChargeValue((prevCharges: ChargeItem[]) =>
      prevCharges.map((charge: ChargeItem, index: number) =>
        index === prevCharges.length - 1
          ? { ...charge, isAdded: true, isSlab: true }
          : charge
      )
    );
    setSlabGroups((prevSlabGroups: SlabGroupItem[][]) => [
      ...prevSlabGroups,
      [
        {
          regular_rate: 0,
          premium_rate: 0,
          minimum: "0",
          maximum: "0",
          rate_type: "",
          rate: "0",
          isAdded: false,
          dh_id: "1",
          name: "SUPER DISTRIBUTOR",
        },
        {
          regular_rate: 0,
          premium_rate: 0,
          minimum: "0",
          maximum: "0",
          rate_type: "",
          rate: "0",
          isAdded: false,
          dh_id: "2",
          name: "MASTER DISTRIBUTOR",
        },
        {
          regular_rate: 0,
          premium_rate: 0,
          minimum: "0",
          maximum: "0",
          rate_type: "",
          rate: "0",
          isAdded: false,
          dh_id: "3",
          name: "DISTRIBUTOR",
        },
        {
          regular_rate: 0,
          premium_rate: 0,
          minimum: "0",
          maximum: "0",
          rate_type: "",
          rate: "0",
          isAdded: false,
          dh_id: "0",
          name: "RETAILER",
        },
      ],
    ]);
    setModel(!model);
  };
  return (
    <>
      {model && (
        <div className=" overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative  w-full max-w-[400px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md">
              <div className="px-3 py-[10px] w-full bg-grayColor rounded-t-md border-b border-lineColor ">
                <h5 className="text-textColor text-font16 font-semibold uppercase">
                  Slab wise
                </h5>
              </div>
              <div className="p-3 md:p-5 w-full">
                <form>
                  {/* <SelectInput
                    option={options}
                    label="Charge Rate Type"
                    placeholder="Select Charge Rate Type"
                    InputName="bannerType"
                    mandatory={true}
                  /> */}
                  <FormSelectHandel
                    label="Charge Rate Type"
                    options={ChargeRateTypeOption}
                    placeholder=""
                    handleChange={(value: { value: string }) => {
                      const newRate = ChargeValue?.map(
                        (charge: ChargeItem, index: number) => {
                          if (index === ChargeValue.length - 1) {
                            return {
                              ...charge,
                              rate_type: value.value,
                            };
                          }
                          return charge;
                        }
                      );
                      setChargeValue(newRate);
                    }}
                    mandatory={true}
                  />
                  <FormInputHandel
                    label="Minimum Charge"
                    placeholder="Enter your Text here"
                    handleChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                      if (Number(e.target.value) < 0) {
                        e.target.value = "";
                        return;
                      }
                      const newRate = ChargeValue?.map(
                        (charge: ChargeItem, index: number) => {
                          if (index === ChargeValue.length - 1) {
                            return {
                              ...charge,
                              minimum: e.target.value,
                            };
                          }
                          return charge;
                        }
                      );

                      setChargeValue(newRate);
                    }}
                  />
                  <FormInputHandel
                    label="Maximum Charge"
                    placeholder="Enter your Text here"
                    handleChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                      if (Number(e.target.value) < 0) {
                        e.target.value = "";
                        return;
                      }

                      const newRate = ChargeValue?.map(
                        (charge: ChargeItem, index: number) => {
                          if (index === ChargeValue.length - 1) {
                            return {
                              ...charge,
                              maximum: e.target.value,
                            };
                          }
                          return charge;
                        }
                      );

                      setChargeValue(newRate);
                    }}
                  />
                  <div className="relative w-full mt-5 justify-center flex gap-x-3">
                    <button
                      type="button"
                      className="redBtn"
                      onClick={handleClose}
                    >
                      cancel
                    </button>
                    <button
                      type="submit"
                      className="redBtn"
                      onClick={handleAdd}
                    >
                      <div className="flex justify-center items-center">
                        {isSubmitting ? (
                          <Image
                            unoptimized={true}
                            src={loader}
                            alt="loader"
                            width={0}
                            height={0}
                            className="md:w-[21px] md:h-[21px] w-[18px] h-[18px]"
                          />
                        ) : (
                          "submit"
                        )}
                      </div>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SlabModal;
