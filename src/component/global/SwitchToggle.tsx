import React from "react";
const SwitchToggle = ({
  IsDeActive,
  toggleClick,
  isDisabled = false,
  isSubmiting = false,
}: {
  IsDeActive?: boolean;
  toggleClick?: () => void;
  isDisabled?: boolean;
  isSubmiting?: boolean;
}) => {
  return (
    <label
      className={`inline-flex items-center ${
        isDisabled ? "cursor-not-allowed" : "cursor-pointer"
      } ${isSubmiting ? "cursor-progress" : ""}`}
    >
      <div className="relative  rounded-full">
        <input
          type="checkbox"
          value=""
          className="sr-only"
          onClick={toggleClick}
        />
        <div
          className={`h-[13px] w-[25px] rounded-full  shadow-inner  ${
            !IsDeActive ? "bg-redColor" : "bg-TableHeader"
          }`}
        ></div>
        <div
          className={` shadow-switch-1 absolute  top-[1px] h-[11px] w-[11px]  rounded-full  transition ${
            !IsDeActive ? "left-[12px] bg-white" : "left-[2px] bg-white"
          }`}
        ></div>
      </div>
    </label>
  );
};

export default SwitchToggle;
