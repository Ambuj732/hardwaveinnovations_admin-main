import { FieldArray } from "formik";
import React from "react";
import {
  Control,
  Controller,
  FieldErrors,
  FieldValues,
  Path,
} from "react-hook-form";
import DatePicker, { DateObject } from "react-multi-date-picker";
import InputIcon from "react-multi-date-picker/components/input_icon";
import InputLable from "./InputLable";
import InputError from "./InputError";

const ForminputDate = <T extends FieldValues>({
  dateLabel,
  dateName,
  dateplaceholder,
  control,
  errors,
  mandatory = false,
  maxdate,
  mindate,
}: {
  dateLabel: string;
  dateName: Path<T>;
  dateplaceholder: string;
  control: Control<T>;
  errors: FieldErrors<T>;
  mandatory?: boolean;
  maxdate?: DateObject | Date | string | undefined | null;
  mindate?: DateObject | Date | string | undefined | null;
}) => {
  return (
    <div>
      <div className="w-full mb-2">
        <InputLable inputLable={dateLabel} mandatory={mandatory} />

        <Controller
          control={control}
          name={dateName}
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
              format={"YYYY-MM-DD"}
              value={field.value}
              name={dateName}
              placeholder={dateplaceholder}
              maxDate={maxdate || undefined}
              minDate={mindate || undefined}
              arrow={true}
              render={<InputIcon />}
              zIndex={50}
            />
          )}
        />

        <InputError errors={errors} inputname={dateName} />
      </div>
    </div>
  );
};

export default ForminputDate;
