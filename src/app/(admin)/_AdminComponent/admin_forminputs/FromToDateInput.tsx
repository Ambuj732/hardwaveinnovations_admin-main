import InputError from "@/component/FormField/InputError";
import { useState } from "react";
import {
  Control,
  Controller,
  FieldErrors,
  FieldValues,
  Path,
} from "react-hook-form";
import DatePicker, { DateObject } from "react-multi-date-picker";
import InputIcon from "react-multi-date-picker/components/input_icon";
import { FieldArray } from "formik";

const FromToDateInput = <T extends FieldValues>({
  label,
  errors,
  type,
  InputName,
  control,
  placeholder,
  mandatory,
  disabled,
  maxdate,
  mindate,
}: {
  label?: string;
  errors?: FieldErrors<T>;
  type?: string;
  InputName: Path<T>;
  placeholder?: string;
  disabled?: boolean;
  mandatory?: boolean;
  control: Control<T>;
  maxdate?: DateObject | Date | string | undefined | null;
  mindate?: DateObject | Date | string | undefined | null;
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
        control={control}
        name={InputName}
        render={({ field }) => (
          <DatePicker
            {...FieldArray}
            onChange={(selectedDate) => {
              if (selectedDate) {
                const formattedDate = (selectedDate as DateObject).format(
                  "YYYY-MM-DD"
                );
                field.onChange(formattedDate);
              } else {
                field.onChange("");
              }
            }}
            arrow={true}
            format={"YYYY-MM-DD"}
            render={<InputIcon />}
            value={field.value}
            type={type}
            name={InputName}
            placeholder={placeholder}
            disabled={disabled}
            maxDate={maxdate || undefined}
            minDate={mindate || undefined}
          />
        )}
      />

      {errors && <InputError errors={errors} inputname={InputName} />}
    </div>
  );
};

export default FromToDateInput;
