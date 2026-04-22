import { TiArrowSortedDown } from "react-icons/ti";
import {
  components,
  CSSObjectWithLabel,
  DropdownIndicatorProps,
  GroupBase,
  StylesConfig,
} from "react-select";

export type Option = {
  label: string;
  value: string;
};

export const customStyle: StylesConfig<Option, false, GroupBase<Option>> = {
  control: (
    styles: CSSObjectWithLabel,
    { isDisabled, isFocused }: { isDisabled: boolean; isFocused: boolean }
  ) => ({
    ...styles,
    borderColor: "#CCCCCC !important",
    minHeight: "39px !important",
    height: "100% !important",
    alignItems: "start !important",
    display: "flex !important",
    outline: "none !important",
    fontSize: "14px !important",
    ...(isDisabled && {
      backgroundColor: "#CFDFE0 !important",
      fontWeight: "300",
    }),
    ...(isFocused && {
      backgroundColor: "#fff !important",
      boxShadow: "none!important",
    }),
  }),
  option: (styles: CSSObjectWithLabel, state) => ({
    ...styles,
    padding: "4px 10px !important",
    zIndex: "50 !important",
    color: "#2A2A2A !important",
    backgroundColor: state.isFocused ? "#CCCCCC" : "white",
  }),
  dropdownIndicator: (provided: CSSObjectWithLabel) => ({
    ...provided,
    color: "#C2272C !important",
    backgroundColor: "#fff",
    width: "37px !important",
    alignItems: "center !important",
    display: "flex !important",
    height: "100% !important",
    padding: "9px !important",
    borderRadius: "4px!important",
  }),
  menu: (provided: CSSObjectWithLabel) => ({
    ...provided,
    color: " #000 !important",
    outline: "none !important",
    fontSize: "14px !important",
    zIndex: "10 !important",
  }),
  menuList: (provided: CSSObjectWithLabel) => ({
    ...provided,
    boxShadow:
      "rgba(50, 50, 93, 0.25) 0px 6px 12px -2px, rgba(0, 0, 0, 0.3) 0px 3px 7px -3px",
  }),
  indicatorSeparator: (provided: CSSObjectWithLabel) => ({
    ...provided,
    width: "0px",
    backgroundColor: "#1daaaf",
  }),
  indicatorsContainer: (provided: CSSObjectWithLabel) => ({
    ...provided,
  }),
  valueContainer: (provided: CSSObjectWithLabel) => ({
    ...provided,
    padding: "5px 8px !important",
    outline: "none !important",
  }),
  placeholder: (styles: CSSObjectWithLabel) => ({
    ...styles,
    color: "#a1a1a1",
    fontWeight: "300",
  }),
  input: (provided: CSSObjectWithLabel) => ({
    ...provided,
    fontSize: "14px !important",
    padding: "5px 8px !important",
    margin: "0px !important",
  }),
  menuPortal: (base: CSSObjectWithLabel) => ({
    ...base,
    zIndex: "20 !important",
  }),
};

export const DropdownIndicator = (
  props: DropdownIndicatorProps<Option, false, GroupBase<Option>>
) => {
  return (
    <components.DropdownIndicator {...props}>
      <TiArrowSortedDown className="size-5" />
    </components.DropdownIndicator>
  );
};
