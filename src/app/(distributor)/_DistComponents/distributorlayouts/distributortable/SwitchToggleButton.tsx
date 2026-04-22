"use client";
import React from "react";
import toast from "react-hot-toast";
import Switchbutton from "./Switchbutton";
import { handelToggle } from "@/apis/extraApis/HandelToggleApi";

export type ToggleItem = {
  [key: string]: string | boolean;
  is_deactive: boolean;
  is_user_service_provider: boolean;
};

const SwitchToggleButton = ({
  id,
  url,
  isdeactive,
  setData,
  is_off = false,
  setToggleAlertModel,
  setToggleAlertMessage,
  idKey,
  userId,
  extrakey,
  extraValue,
}: {
  id: string;
  url: string;
  isdeactive: boolean;
  is_off?: boolean;
  setData: React.Dispatch<
    React.SetStateAction<Record<string, string | boolean>[]>
  >;
  setToggleAlertModel?: React.Dispatch<React.SetStateAction<boolean>>;
  setToggleAlertMessage?: React.Dispatch<React.SetStateAction<string>>;
  idKey: string;
  userId?: string | number;
  extrakey?: string;
  extraValue?: string;
}) => {
  const handelTooggel = async () => {
    const toggleValue = await handelToggle({
      id: id,
      url: url,
      idKey: idKey,
      userId: userId?.toString(),
      extrakey: extrakey,
      extraValue: extraValue,
    });
    if (toggleValue) {
      if (toggleValue?.st === true) {
        toast.success(toggleValue?.msg);
        setData((prevData: Record<string, string | boolean>[]) => {
          const updatedResults = prevData?.map(
            (item: Record<string, string | boolean>) => {
              return item[idKey] === id
                ? {
                    ...item,
                    is_deactive: !item.is_deactive,
                    is_user_service_provider: !item.is_user_service_provider,
                  }
                : item;
            }
          );
          return updatedResults;
        });
      } else if (toggleValue?.st === "fail") {
        toast.error(toggleValue?.msg || "error in update status");
        setToggleAlertModel?.(true);
        setToggleAlertMessage?.(toggleValue?.msg || "error in update status");
      } else {
        toast.error(toggleValue?.msg || "error in update status");
      }
    }
  };

  return (
    <>
      <div
        className={`flex justify-center items-center ${
          is_off && "cursor-not-allowed"
        }`}
      >
        <Switchbutton
          isdeactive={isdeactive}
          toggleclick={is_off ? () => {} : () => handelTooggel()}
        />
      </div>
    </>
  );
};

export default SwitchToggleButton;
