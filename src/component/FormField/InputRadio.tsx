"use client";
import React from "react";

const InputRadio = ({
  label,
  name,
  value,
  checked,
  onChange,
  className,
}: {
  label: string;
  name: string;
  value: string;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}) => {
  return (
    <div className={`w-full mb-3 ${className}`}>
      <label
        className={`flex items-center cursor-pointer space-x-2 py-2 rounded-[5px] px-2 ${
          checked
            ? "border border-redColor shadow-lg"
            : "border border-lineColor"
        }`}
      >
        <input
          type="radio"
          name={name}
          value={value}
          checked={checked}
          onChange={onChange}
          className="sr-only px-3"
        />
        <div
          className={`w-[17px] h-[17px] border border-gray-300 rounded-full flex items-center justify-center transition-all ${
            checked ? "bg-[#c62828]" : "bg-white"
          }`}
        >
          {checked && <div className="w-[7px] h-[7px] bg-white rounded-full" />}
        </div>
        <span className="text-font13 font-medium text-textColor capitalize">
          {label}
        </span>
      </label>
    </div>
  );
};

export default InputRadio;
