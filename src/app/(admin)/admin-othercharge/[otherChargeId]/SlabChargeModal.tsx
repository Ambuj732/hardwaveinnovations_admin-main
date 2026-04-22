"use client";
import React from "react";
import toast from "react-hot-toast";
import FormInputHandel from "../../_AdminComponent/admin_forminputs/FormInputHandel";
import FormSelectHandel from "../../_AdminComponent/admin_forminputs/FormSelectHandel";
import { CSSObjectWithLabel } from "react-select";
interface ChargeValue {
  charge_type: string;
  minimum: string;
  maximum: string;
  charge: string;
  isAdded: boolean;
}

const ChargeRateTypeOption = [
  { value: "is_flat", label: "Fixed" },
  { value: "is_percent", label: "Percentage" },
];

const SlabChargeModal = ({
  model,
  setModel,
  setChargeValue,
  ChargeValue,
  chargeTypeValue,
  setChargeTypeValue,
}: {
  model: boolean;
  setModel: React.Dispatch<React.SetStateAction<boolean>>;
  ChargeValue: ChargeValue[];
  setChargeValue: React.Dispatch<React.SetStateAction<ChargeValue[]>>;
  chargeTypeValue: string;
  setChargeTypeValue: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const handleClose = () => {
    setChargeValue(
      (
        prevCharges: {
          charge_type: string;
          minimum: string;
          maximum: string;
          charge: string;
          isAdded: boolean;
        }[]
      ) => prevCharges.slice(0, -1) // Remove the last unsaved row
    );
    setModel(!model);
  };

  const handleAdd = () => {
    const lastCharge = ChargeValue[ChargeValue.length - 1];

    if (
      !lastCharge?.charge_type ||
      !lastCharge?.minimum ||
      !lastCharge?.maximum ||
      Number(lastCharge?.charge) < 0
    ) {
      toast.error("Please fill in all the required fields.");
      return;
    }

    setChargeValue((prevCharges) =>
      prevCharges.map((charge, index: number) =>
        index === prevCharges.length - 1
          ? { ...charge, isAdded: true, isSlab: true }
          : charge
      )
    );
    setModel(!model);
  };

  return (
    <>
      {model && (
        <div className=" overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative  w-full max-w-[350px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md">
              <div className="px-3 py-[10px] w-full bg-grayColor rounded-t-md border-b border-lineColor ">
                <h5 className="text-textColor text-font16 font-semibold uppercase">
                  Slab wise
                </h5>
              </div>
              <div className="p-3 md:p-5 w-full">
                <form>
                  <FormSelectHandel
                    label="Charge Rate Type"
                    options={ChargeRateTypeOption}
                    placeholder=""
                    handleChange={(value: { value: string }) => {
                      const newRate = ChargeValue?.map((charge, index) => {
                        if (index === ChargeValue.length - 1) {
                          return {
                            ...charge,
                            charge_type: value.value,
                          };
                        }
                        return charge;
                      });
                      setChargeValue(newRate);
                      setChargeTypeValue(value.value);
                    }}
                    styles={{
                      control: (
                        styles: CSSObjectWithLabel,
                        { isFocused }: { isFocused: boolean }
                      ) => ({
                        ...styles,
                        border: "1px solid #e6e6e6 !important",
                        borderRadius: "5px !important",
                        ...(isFocused && {
                          border: "1px solid #e6e6e6 !important",
                        }),
                        "&:hover": {
                          border: "1px solid #e6e6e6 !important",
                        },
                      }),
                    }}
                    className="mb-4"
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
                        (charge: ChargeValue, index: number) => {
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
                        (charge: ChargeValue, index: number) => {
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

                  <FormInputHandel
                    label="Charge Value"
                    placeholder="Enter your Text here"
                    handleChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                      if (Number(e.target.value) < 0) {
                        e.target.value = "";
                        return;
                      }
                      if (
                        chargeTypeValue === "is_percent" &&
                        Number(e.target.value) > 100
                      ) {
                        e.target.value = "";
                        return;
                      }
                      const newRate = ChargeValue?.map(
                        (charge: ChargeValue, index: number) => {
                          if (index === ChargeValue.length - 1) {
                            return {
                              ...charge,
                              charge: e.target.value,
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
                      type="button"
                      className="redBtn"
                      onClick={handleAdd}
                    >
                      {/* <div className="flex justify-center items-center">
                        {loading ? (
                          <Image
                            unoptimized={true}
                            src={loader}
                            alt="loader"
                            width={0}
                            height={0}
                            className="md:w-[21px] md:h-[21px] w-[18px] h-[18px]"
                          />
                        ) : (
                          "Add"
                        )}
                      </div> */}
                      Add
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

export default SlabChargeModal;
