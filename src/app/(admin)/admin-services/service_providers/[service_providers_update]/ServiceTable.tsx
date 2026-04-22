"use client";
import { findLabel } from "@/app/(admin)/_AdminComponent/admin_forminputs/findLabel";
import TableHeader from "@/app/(admin)/_AdminComponent/adminLayout/table/TableHeader";
import ServiceSelect from "@/component/FormField/ServiceSelect";
import React from "react";

const tableHeader = [
  { label: "Rate Type" },
  { label: "Super Distributor" },
  { label: "Master Distributor" },
  { label: " Distributor" },
  { label: " Retailer" },
];
const ChargeTypeOption = [
  { value: "CR", label: "Credit (Cr)" },
  { value: "DR", label: "Debit (Dr)" },
];
const commissionTypeOptions = [
  { value: "COMMISSION WITH GST", label: "COMMISSION WITH GST" },
  { value: "COMMISSION WITHOUT GST", label: "COMMISSION WITHOUT GST" },
];
const WalletRetailerOption = [
  { value: "main_wallet", label: "main wallet" },
  { value: "commission_wallet", label: "commission wallet" },
  { value: "cashin_wallet", label: "cashin wallet" },
  { value: "pg_wallet", label: "pg wallet" },
];
const WalletDistributorOption = [
  { value: "main_wallet", label: "main wallet" },
  { value: "commission_wallet", label: "commission wallet" },
];

interface ChargeSetUpProps {
  chargeValue: {
    rate_type: string;
    minimum: string;
    maximum: string;
    rate: string;
    isAdded: boolean;
    isSlab?: boolean;
    hours?: string;
  }[];
  setChargeValue: React.Dispatch<
    React.SetStateAction<
      {
        rate_type: string;
        minimum: string;
        maximum: string;
        rate: string;
        isAdded: boolean;
        isSlab?: boolean;
      }[]
    >
  >;
  slabGroups: {
    regular_rate: number;
    premium_rate: number;
    rate_type: string;
    minimum: string;
    maximum: string;
    rate: string;
    isAdded: boolean;
    charge_type?: string;
    commission_type?: string;
    effective_wallet?: string;
    dh_id?: string;
    name?: string;
  }[][];
  setSlabGroups: React.Dispatch<
    React.SetStateAction<
      {
        regular_rate: number;
        premium_rate: number;
        rate_type: string;
        minimum: string;
        maximum: string;
        rate: string;
        isAdded: boolean;
        isSlab?: boolean;
        charge_type?: string;
        commission_type?: string;
        effective_wallet?: string;
        dh_id?: string;
        name: string;
      }[][]
    >
  >;
  isPremium: boolean;
  hours?: string;
}

const ServiceTable = ({
  chargeValue,
  slabGroups,
  setSlabGroups,
  isPremium,
  hours,
}: ChargeSetUpProps) => {
  return (
    <div className=" w-full px-3 py-2">
      <div className=" shadow-inner horizontal-scroll ">
        <table className="w-full ">
          <thead className="w-full bg-TableHeader  border border-lineColor">
            <tr>
              {tableHeader.map((item, index) => (
                <TableHeader key={index + 1} value={item} />
                // <th
                //   className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-start"
                //   key={index}
                // >
                //   {item.label}
                // </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {chargeValue.map((chargeItem, chargeIndex) => {
              return (
                <React.Fragment key={chargeIndex + 1}>
                  <tr
                    className="border-collapse border border-lineColor align-top"
                    key={chargeIndex + 1}
                  >
                    <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                      <div className=" border border-lineColor mb-[6px] flex items-center h-[34px] ">
                        <div className="flex items-center w-[200px]">
                          <p className="text-textColor/40 ps-2 pe-1 capitalize">
                            rate type:
                          </p>
                          <div className="relative">
                            <div className="text-textColor/40 ps-1 pe-1 border-lineColor px-2 capitalize">
                              {chargeItem.isSlab ? "slab /" : ""}{" "}
                              {chargeItem.rate_type === "is_flat"
                                ? "fixed"
                                : "percent"}
                            </div>
                          </div>
                        </div>
                      </div>
                      {Number(chargeItem.minimum) > 0 && (
                        <div className="py-[5px] border border-lineColor mb-[6px] flex items-center h-[34px]">
                          <div className="flex items-center w-[200px]">
                            <p className="text-textColor/40 ps-2 pe-1 capitalize">
                              minimum:
                            </p>
                            <div className="relative">
                              <div className="text-textColor/40 ps-2 pe-1 border-lineColor px-2 py-1 capitalize">
                                {chargeItem.minimum}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                      {Number(chargeItem.maximum) > 0 && (
                        <div className="py-[5px] border border-lineColor mb-[6px] flex items-center ">
                          <div className="flex items-center w-[200px]">
                            <p className="text-textColor/40 ps-2 pe-1 capitalize">
                              maximum:
                            </p>
                            <div className="relative">
                              <div className="text-textColor/40 ps-2 pe-1 border-lineColor px-2 py-1 capitalize">
                                {chargeItem.maximum}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </td>

                    {slabGroups.map((slabGroupsitem, slabGroupsindex) => {
                      return (
                        <React.Fragment key={slabGroupsindex + 1}>
                          {chargeIndex === slabGroupsindex &&
                          slabGroupsitem.length > 0
                            ? slabGroupsitem.map((item, index) => {
                                return (
                                  <React.Fragment key={index + 1}>
                                    <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                                      <div className="border border-lineColor mb-[6px] h-[34px] flex items-center ">
                                        {isPremium ? (
                                          <></>
                                        ) : (
                                          <>
                                            <div className="flex items-center w-[200px]">
                                              <p className="text-textColor/40 ps-2 pe-1 capitalize">
                                                Charge:
                                              </p>
                                              <div className="relative">
                                                <input
                                                  type="number"
                                                  name="charge"
                                                  className="border-0 bg-transparent w-full px-1 outline-none text-font14"
                                                  value={item.rate ?? ""}
                                                  placeholder="0"
                                                  onChange={(e) =>
                                                    setSlabGroups((prev) => {
                                                      return prev.map(
                                                        (
                                                          previtem,
                                                          previndex
                                                        ) => {
                                                          return previtem.map(
                                                            (item, i) => {
                                                              return i ===
                                                                index &&
                                                                chargeIndex ===
                                                                  previndex
                                                                ? {
                                                                    ...item,
                                                                    rate: e
                                                                      .target
                                                                      .value,
                                                                    rate_type:
                                                                      chargeItem.rate_type,
                                                                    minimum:
                                                                      chargeItem.minimum,
                                                                    maximum:
                                                                      chargeItem.maximum,
                                                                    isSlab:
                                                                      chargeItem.isSlab ??
                                                                      false,
                                                                  }
                                                                : item;
                                                            }
                                                          );
                                                        }
                                                      );
                                                    })
                                                  }
                                                />
                                              </div>
                                            </div>
                                          </>
                                        )}
                                        <div className="border-s border-lineColor">
                                          <div className="flex items-center w-[175px]">
                                            <p className="text-textColor/40 px-2">
                                              Type:
                                            </p>
                                            <ServiceSelect
                                              option={ChargeTypeOption}
                                              placeholder="CR"
                                              // InputName="bannerType"
                                              handleChange={(value: {
                                                value: string;
                                              }) => {
                                                setSlabGroups((prev) =>
                                                  prev.map(
                                                    (previtem, previndex) => {
                                                      return previtem.map(
                                                        (item, i) => {
                                                          return i === index &&
                                                            chargeIndex ===
                                                              previndex
                                                            ? {
                                                                ...item,
                                                                charge_type:
                                                                  value.value,
                                                              }
                                                            : item;
                                                        }
                                                      );
                                                    }
                                                  )
                                                );
                                              }}
                                              value={
                                                item.charge_type
                                                  ? {
                                                      label: findLabel(
                                                        ChargeTypeOption,
                                                        item.charge_type
                                                      ),
                                                      value: item.charge_type,
                                                    }
                                                  : null
                                              }
                                            />
                                          </div>
                                        </div>
                                      </div>
                                      <div className="border border-lineColor mb-[6px] h-[34px] flex items-center ">
                                        <div className="flex items-center justify-between w-full">
                                          <p className="text-textColor/40 ps-2 pe-1">
                                            Commission Type:
                                          </p>
                                          <div className="relative w-full">
                                            {item.charge_type === "CR" ? (
                                              <ServiceSelect
                                                option={commissionTypeOptions}
                                                placeholder="Without GST"
                                                // InputName="bannerType"
                                                handleChange={(value: {
                                                  value: string;
                                                }) =>
                                                  setSlabGroups((prev) =>
                                                    prev.map(
                                                      (previtem, previndex) => {
                                                        return previtem.map(
                                                          (item, i) => {
                                                            return i ===
                                                              index &&
                                                              chargeIndex ===
                                                                previndex
                                                              ? {
                                                                  ...item,
                                                                  commission_type:
                                                                    value.value,
                                                                }
                                                              : item;
                                                          }
                                                        );
                                                      }
                                                    )
                                                  )
                                                }
                                                value={
                                                  item.commission_type
                                                    ? {
                                                        label: findLabel(
                                                          commissionTypeOptions,
                                                          item.commission_type
                                                        ),
                                                        value:
                                                          item.commission_type,
                                                      }
                                                    : null
                                                }
                                              />
                                            ) : (
                                              <span>CHARGE WITH GST</span>
                                            )}
                                          </div>
                                        </div>
                                      </div>
                                      <div className="border border-lineColor h-[34px] flex items-center ">
                                        <div className="flex items-center w-full">
                                          <p className="text-textColor/40 ps-2 pe-1">
                                            Ledger:
                                          </p>
                                          <div className="relative w-full">
                                            <ServiceSelect
                                              placeholder="main_wallet"
                                              option={
                                                item.name === "RETAILER"
                                                  ? WalletRetailerOption
                                                  : WalletDistributorOption
                                              }
                                              handleChange={(value: {
                                                value: string;
                                              }) =>
                                                setSlabGroups((prev) =>
                                                  prev.map(
                                                    (previtem, previndex) => {
                                                      return previtem.map(
                                                        (item, i) => {
                                                          return i === index &&
                                                            chargeIndex ===
                                                              previndex
                                                            ? {
                                                                ...item,
                                                                effective_wallet:
                                                                  value.value,
                                                                commission_type:
                                                                  item.charge_type ===
                                                                  "DR"
                                                                    ? "CHARGE WITH GST"
                                                                    : item.commission_type,
                                                              }
                                                            : item;
                                                        }
                                                      );
                                                    }
                                                  )
                                                )
                                              }
                                              value={
                                                item.effective_wallet
                                                  ? {
                                                      label: findLabel(
                                                        item.name === "RETAILER"
                                                          ? WalletRetailerOption
                                                          : WalletDistributorOption,
                                                        item.effective_wallet
                                                      ),

                                                      value:
                                                        item.effective_wallet,
                                                    }
                                                  : null
                                              }
                                            />
                                          </div>
                                        </div>
                                      </div>
                                    </td>
                                  </React.Fragment>
                                );
                              })
                            : ""}
                        </React.Fragment>
                      );
                    })}
                  </tr>
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ServiceTable;
