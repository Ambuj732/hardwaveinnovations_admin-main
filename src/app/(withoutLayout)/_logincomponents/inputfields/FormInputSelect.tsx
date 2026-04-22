import React, { useEffect } from "react";
import {
  Control,
  Controller,
  FieldErrors,
  FieldValues,
  Path,
  UseFormSetValue,
  PathValue,
} from "react-hook-form";
import TableSelect from "@/components/selectComponents/TableSelect";
import { Option } from "@/components/selectComponents/SelectStyle";
import { findLabel } from "@/lib/findlabel/findLabel";
import InputLable from "./InputLable";
import InputError from "./InputError";

const FormInputSelect = <T extends FieldValues>({
  options,
  name,
  placeholder,
  setSelectSearchValue,
  selectLabel,
  errors,
  control,
  updateId,
  setValue,
  mandatory = false,
  isDisabled = false,
}: {
  options: Option[];
  name: Path<T>;
  placeholder?: string;
  setSelectSearchValue: (value: string) => void;
  selectLabel: string;
  errors: FieldErrors<T>;
  control: Control<T>;
  updateId?: string;
  setValue?: UseFormSetValue<T>;
  mandatory?: boolean;
  isDisabled?: boolean;
}) => {
  // const { setValue } = useFormContext();
  useEffect(() => {
    if (Number(updateId) > 0) {
      const initialValue: { label: string; value: string } = {
        label: findLabel(options, updateId as string),
        value: updateId?.toString() || "",
      };
      setValue?.(name, initialValue?.value as PathValue<T, Path<T>>);
    }
  }, []);

  return (
    <div className="w-full mb-2">
      <InputLable inputLable={selectLabel} mandatory={mandatory} />

      <Controller
        name={name}
        control={control}
        render={({ field }) => {
          const selectedOption = options?.find(
            (option: { value: string | number; label: string }) =>
              option.value === field.value
          );

          return (
            <TableSelect
              {...field}
              options={options}
              isDisabled={isDisabled}
              value={selectedOption || null}
              setSelectSearchValue={(value: string) =>
                setSelectSearchValue(value)
              }
              onChange={(selected: {
                value: string | number;
                label: string;
              }) => {
                field.onChange(selected.value);
              }}
              placeholder={placeholder}
            />
          );
        }}
      />

      <InputError errors={errors} inputname={name} />
    </div>
  );
};

export default FormInputSelect;
