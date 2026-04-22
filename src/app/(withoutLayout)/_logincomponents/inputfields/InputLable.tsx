import React from "react";

const InputLable = ({
  inputLable,
  mandatory,
}: {
  inputLable: string;
  mandatory: boolean;
}) => {
  return (
    <>
      {" "}
      <div className="w-full mb-1 text-left">
        <label className="text-[14px] font-normal text-black text-left capitalize">
          {inputLable}
        </label>
        {mandatory && <span className="text-err ml-[2px]">*</span>}
      </div>
    </>
  );
};

export default InputLable;
