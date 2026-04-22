"use client";
import {
  components,
  StylesConfig,
  GroupBase,
  CSSObjectWithLabel,
  DropdownIndicatorProps,
} from "react-select";
import { TiArrowSortedDown } from "react-icons/ti";

export const customServiceStyle: StylesConfig<
  { value: string; label: string },
  false
> = {
  control: (
    styles: CSSObjectWithLabel,
    { isDisabled, isFocused }: { isDisabled: boolean; isFocused: boolean }
  ) => ({
    ...styles,
    borderColor: "#CCCCCC !important",
    height: "100% !important",
    alignItems: "start !important",
    border: "0px solid !important",
    display: "flex !important",
    outline: "none !important",
    minHeight: "32px!important",
    fontSize: "13px !important",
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
    backgroundColor: state.isFocused ? "#CCCCCC" : "white", // Change background color on hover
  }),
  dropdownIndicator: (provided: CSSObjectWithLabel) => ({
    ...provided,
    color: "#C2272C !important",
    backgroundColor: "#fff",

    alignItems: "center !important",
    display: "flex !important",
    height: "100% !important",
    padding: "2px !important",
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
    padding: "2px 2px !important",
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
    padding: "2px 2px !important",
    margin: "0px !important",
  }),
  menuPortal: (base: CSSObjectWithLabel) => ({
    ...base,
    zIndex: "20 !important",
  }),
};

export const DropdownIndicator = (
  props: DropdownIndicatorProps<
    { value: string; label: string },
    false,
    GroupBase<{ value: string; label: string }>
  >
) => {
  return (
    <components.DropdownIndicator {...props}>
      <TiArrowSortedDown className="size-3" />
    </components.DropdownIndicator>
  );
};
