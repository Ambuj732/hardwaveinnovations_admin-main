import React from "react";

const InputAdminLabel = ({
  inputLabel,
  mandatory = false,
}: {
  inputLabel: string;
  mandatory?: boolean;
}) => {
  return (
    <>
      <div className="w-full mb-1 text-left">
        <label className="text-font14 font-normal text-textColor text-left capitalize">
          {inputLabel}
        </label>
        {mandatory && <span className="text-lightRed ml-[2px]">*</span>}
      </div>
    </>
  );
};

export default InputAdminLabel;
