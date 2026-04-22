"use client";
import React, { useState } from "react";
import { FaCheck } from "react-icons/fa";
const InputCheckBox = ({
  checkLabel,
  ClassName,
}: {
  checkLabel?: string;
  ClassName?: string;
}) => {
  const [checked, setChecked] = useState(false);
  return (
    <div className={`w-full mb-4 md:mt-[33px] ${ClassName}`}>
      <label className="flex items-center cursor-pointer space-x-2">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => setChecked(e.target.checked)}
          className="sr-only"
        />
        <div
          className={`w-[17px] h-[17px] border border-gray-300 rounded-sm flex items-center justify-center transition-all ${
            checked ? "bg-[#c62828]" : "bg-white"
          }`}
        >
          {checked && <FaCheck className="text-white text-[9px]" />}
        </div>
        <span className="text-font14 xl:text-font15 font-normal text-textColor capitalize">
          {checkLabel}
        </span>
      </label>
    </div>
  );
};

export default InputCheckBox;
