"use client";
import React from "react";
import toast from "react-hot-toast";
import { handelToggle } from "@/apis/extraApis/HandelToggleApi";
import SwitchToggle from "@/component/global/SwitchToggle";

export type ToggleItem = {
  [key: string]: string | boolean;
  is_deactive: boolean;
  is_user_service_provider: boolean;
};

const AdminSwitchToggleButton = ({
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
  spId,
  extraDeactive = false,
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
  spId?: string;
  extraDeactive?: boolean;
}) => {
  const [isToggelSubmiting, setIsToggelSubmiting] = React.useState(false);

  const handelTooggel = async () => {
    setIsToggelSubmiting(true);
    const toggleValue = await handelToggle({
      id: id,
      url: url,
      idKey: idKey,
      userId: userId?.toString(),
      extrakey: extrakey,
      extraValue: extraValue,
      spId: spId,
    });
    if (toggleValue) {
      if (toggleValue?.st === true) {
        toast.success(toggleValue?.msg);
        setData((prevData: Record<string, string | boolean>[]) => {
          const updatedResults = prevData?.map(
            (item: Record<string, string | boolean>) => {
              return Number(item[idKey]) === Number(id)
                ? {
                    ...item,

                    is_user_service_provider: !item.is_user_service_provider,
                    ...(extrakey && extraValue && !extraDeactive
                      ? { [extrakey]: !item[extrakey] }
                      : { is_deactive: !item.is_deactive }),
                  }
                : item;
            }
          );
          return updatedResults;
        });
        setIsToggelSubmiting(false);
      } else if (toggleValue?.st === "fail") {
        toast.error(toggleValue?.msg || "error in update status");
        setToggleAlertModel?.(true);
        setIsToggelSubmiting(false);
        setToggleAlertMessage?.(toggleValue?.msg || "error in update status");
      } else {
        toast.error(toggleValue?.msg || "error in update status");
        setIsToggelSubmiting(false);
      }
    }
  };

  return (
    <>
        <SwitchToggle
          IsDeActive={isdeactive}
          toggleClick={is_off ? () => {} : () => handelTooggel()}
          isDisabled={is_off}
          isSubmiting={isToggelSubmiting}
        />
    </>
  );
};

export default AdminSwitchToggleButton;
