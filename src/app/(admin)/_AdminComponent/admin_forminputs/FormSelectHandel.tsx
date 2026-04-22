/* eslint-disable @typescript-eslint/no-explicit-any */

import {
  customStyle,
  DropdownIndicator,
} from "@/component/FormField/SelectStyle";
import Select from "react-select";

//-----------------------------------do not remove this comment ---------------------------------------------//
// handleChangeKey: to pass key dynamically, like i want to save value or id from select                     //
// handleSearching : for searching functionality                                                             //
// default value or Value : should be in label value pari                                                    //
//-----------------------------------do not remove this comment ---------------------------------------------//

type FormSelectProps = {
  label?: string;
  options: any;
  placeholder?: string;
  handleChange: any;
  errors?: any;
  className?: string;
  labelClass?: string;
  mandatory?: boolean;
  value?: any;
  styles?: any;
};

const FormSelectHandel: React.FC<FormSelectProps> = ({
  label,
  options,
  placeholder,
  errors,
  handleChange,
  mandatory = false,
  value,
}) => {
  return (
    <>
      <div className="w-full mb-4">
        <p className="text-font14 text-textColor mb-1 capitalize">
          {label}
          {mandatory && (
            <span className="text-redColor text-font14 ms-[2px]">*</span>
          )}
        </p>
        <Select
          onChange={handleChange}
          placeholder={placeholder || "Select"}
          value={value}
          options={options}
          styles={customStyle}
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
        {errors && (
          <div className="text-redColor text-font13 mt-[2px]">{errors}</div>
        )}
      </div>
    </>
  );
};

export default FormSelectHandel;
