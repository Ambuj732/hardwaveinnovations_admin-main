"use client";
import React from "react";
import Select from "react-select";
import { customStyle, DropdownIndicator } from "./SelectStyle";

interface inputSelectProps {
  option: { label: string; value: string }[];
  label?: string;
  errors?: string;
  touched?: boolean;
  type?: string;
  InputName?: string;
  placeholder?: string;
  mandatory?: boolean;
  value?: string | { value: string; label: string } | null;
  isMulti?: boolean;
  isClearable?: boolean;
}
const SelectInput = ({
  option,
  label,
  errors,
  touched,
  InputName,
  placeholder,
  mandatory,
  value,
  isMulti,
  isClearable,
}: inputSelectProps) => {
  return (
    <div className="w-full mb-4">
      <p className="text-font14 text-textColor mb-1 capitalize">
        {label}
        {mandatory && (
          <span className="text-redColor text-font14 ms-[2px]">*</span>
        )}
      </p>
      <Select
        name={InputName}
        placeholder={placeholder}
        value={value}
        options={option}
        styles={customStyle}
        isMulti={isMulti ? undefined : false}
        isClearable={isClearable}
        components={{ DropdownIndicator }}
        theme={(theme) => ({
          ...theme,
          borderRadius: 4,
          outline: 0,
          border: 0,
          colors: {
            ...theme.colors,
            primary: "#CCCCCC",
          },
        })}
      />
      {errors && touched && (
        <div className="text-redColor text-font13 mt-[2px]">{errors}</div>
      )}
    </div>
  );
};

export default SelectInput;
