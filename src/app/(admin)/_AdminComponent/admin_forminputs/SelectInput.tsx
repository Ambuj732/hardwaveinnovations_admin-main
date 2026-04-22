"use client";
import React from "react";
import Select from "react-select";
import {
  Controller,
  Control,
  FieldErrors,
  FieldValues,
  Path,
} from "react-hook-form";
import { customStyle, DropdownIndicator } from "@/component/FormField/SelectStyle";
import InputError from "@/component/FormField/InputError";

const SelectInput = <T extends FieldValues>({
  option,
  label,
  errors,
  touched,
  InputName,
  placeholder,
  mandatory,
  isMulti,
  isClearable,
  control,
}: {
  option: { label: string; value: string }[];
  label?: string;
  errors?: FieldErrors<T>;
  touched?: boolean;
  InputName: Path<T>;
  placeholder?: string;
  mandatory?: boolean;
  value?: string | string[];
  isMulti?: boolean;
  isClearable?: boolean;
  control: Control<T>;
}) => {
  return (
    <div className="w-full mb-4">
      <p className="text-font14 text-textColor mb-1 capitalize">
        {label}
        {mandatory && (
          <span className="text-redColor text-font14 ms-[2px]">*</span>
        )}
      </p>

      <Controller
        name={InputName}
        control={control}
        render={({ field }) => (
          <Select
            {...field}
            value={
              isMulti
                ? option.filter((opt) =>
                    Array.isArray(field.value)
                      ? field.value.includes(opt.value)
                      : false
                  )
                : option.find((opt) => opt.value === field.value) || null
            }
            onChange={(selectedOption) => {
              field.onChange(
                isMulti
                  ? Array.isArray(selectedOption)
                    ? selectedOption.map((opt: { label: string; value: string }) => opt.value)
                    : []
                  : (selectedOption as { label: string; value: string } | null)?.value || ""
              );
            }}
            placeholder={placeholder}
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
        )}
      />

      {errors && touched && (
        <InputError errors={errors} inputname={InputName} />
      )}
    </div>
  );
};

export default SelectInput;
