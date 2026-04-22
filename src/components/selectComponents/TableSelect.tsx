import React from "react";
import Select, { SingleValue } from "react-select";
import { customStyle, DropdownIndicator, Option } from "./SelectStyle";

interface TableSelectProps {
  options: Option[];
  name: string;
  value: Option | null;
  onChange: (selectedOption: Option) => void;
  setSelectSearchValue: (value: string) => void;
  isDisabled?: boolean;
  placeholder?: string;
}

function TableSelect({
  options,
  name,
  value,
  onChange,
  setSelectSearchValue,
  isDisabled,
  placeholder,
}: TableSelectProps) {
  return (
    <Select<Option, false>
      components={{ DropdownIndicator }}
      isDisabled={isDisabled}
      value={value}
      onChange={(newValue: SingleValue<Option>) => {
        onChange(newValue as Option); // Pass the newValue (which can be null) to the parent onChange handler
      }}
      name={name}
      options={options}
      placeholder={placeholder || "Select"}
      // onInputChange={(inputValue: any) => setSelectSearchValue(inputValue)}
      onInputChange={setSelectSearchValue}
      styles={customStyle}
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
  );
}

export default TableSelect;
