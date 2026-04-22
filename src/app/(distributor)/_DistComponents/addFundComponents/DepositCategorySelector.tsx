import React, { JSX } from "react";
import { FieldValues, UseFormReset } from "react-hook-form";
import { AiOutlineBank } from "react-icons/ai";
import { BsCash } from "react-icons/bs";
import { PiHandDeposit } from "react-icons/pi";
import { DepositCategoryType } from "./AddFundModal";

const DepositOption = ({
  icon,
  label,
  isActive,
  onClick,
}: {
  icon: JSX.Element;
  label: string;
  isActive: boolean;
  onClick: () => void;
}) => {
  return (
    <div
      className={`flex justify-center items-center flex-col border ${
        isActive
          ? "border-redColor shadow-[2px_2px_3px_lightgray]"
          : "border-grayBorder"
      } rounded-md p-2 w-[100px] hover:border-redColor cursor-pointer`}
      onClick={onClick}
    >
      <div
        className={`size-[40px] ${
          isActive ? "text-redColor" : "text-grayBorder"
        }`}
      >
        {icon}
      </div>
      <p
        className={`text-sm text-center ${
          isActive ? "text-redColor" : "text-grayBorder"
        }`}
      >
        {label}
      </p>
    </div>
  );
};

const DepositCategorySelector = <T extends FieldValues>({
  DepositCategory,
  setDepositCategory,
  reset,
}: {
  DepositCategory: DepositCategoryType;
  setDepositCategory: React.Dispatch<React.SetStateAction<DepositCategoryType>>;
  reset: UseFormReset<T>;
}) => {
  // Define an array of deposit options
  const depositOptions = [
    {
      label: "Counter Deposit",
      icon: <BsCash className="size-full" />,
      category: "counter_deposit",
    },
    {
      label: "CDM Deposit",
      icon: <PiHandDeposit className="size-full" />,
      category: "cdm_deposit",
    },
    {
      label: "Online Transfer",
      icon: <AiOutlineBank className="size-full" />,
      category: "online_transaction",
    },
  ];

  return (
    <div className="flex justify-start items-center gap-5 overflow-x-auto mb-3">
      {depositOptions.map((option) => (
        <DepositOption
          key={option.category}
          icon={option.icon}
          label={option.label}
          isActive={DepositCategory === option.category}
          onClick={() => {
            setDepositCategory(option.category as DepositCategoryType);
            reset();
          }}
        />
      ))}
    </div>
  );
};

export default DepositCategorySelector;
