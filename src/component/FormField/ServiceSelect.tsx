"use client";
import Select from "react-select";
import { customServiceStyle, DropdownIndicator } from "./ServiceStyle";

interface inputSelectProps {
  option: { label: string; value: string }[];
  type?: string;
  InputName?: string;
  placeholder?: string;
  mandatory?: boolean;
  value?: { value: string; label: string } | null;
  isMulti?: boolean;
  isClearable?: boolean;
  handleChange?: (value: { value: string }) => void;
}
const ServiceSelect = ({
  option,
  InputName,
  placeholder,
  value,
  isMulti,
  isClearable,
  handleChange
}: inputSelectProps) => {
  const handleSelectChange = (newValue: { value: string; label: string } | null) => {
    if (newValue && handleChange) {
      handleChange({ value: newValue.value });
    }
  };

  return (
    <div className="w-full">
      <Select
        name={InputName}
        placeholder={placeholder}
        onChange={handleSelectChange}
        value={value}
        options={option}
        styles={customServiceStyle}
        isMulti={isMulti ? undefined : false}
        isClearable={isClearable}
        components={{ DropdownIndicator }}
        theme={(theme) => ({
          ...theme,
          borderRadius: 0,
          outline: 0,
          border: 0,
          colors: {
            ...theme.colors,
            primary: "#CCCCCC",
          },
        })}
      />
    </div>
  );
};

export default ServiceSelect;
