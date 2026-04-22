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
import { findLabel } from "./findLabel";
import TableSelect from "@/components/selectComponents/TableSelect";
import { Option } from "@/components/selectComponents/SelectStyle";
import InputAdminLabel from "./InputAdminLabel";
import InputAdminError from "./InputAdminError";

const FormAdminSelectStateValue = <T extends FieldValues>({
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
  selectedValue,
  onChange,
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
  selectedValue?: { value: string; label: string } | null;
  onChange?: (selected: { value: string; label: string }) => void;
}) => {
  // const { setValue } = useFormContext();
  useEffect(() => {
    if (Number(updateId) > 0) {
      const initialValue: { label: string; value: string } = {
        label: findLabel(options, updateId),
        value: updateId?.toString() || "",
      };
      setValue?.(name, initialValue?.value as PathValue<T, Path<T>>);
    }
  }, []);

  return (
    <div className="w-full mb-4">
      <InputAdminLabel inputLabel={selectLabel} mandatory={mandatory} />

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
              value={selectedValue ? selectedValue : selectedOption || null}
              setSelectSearchValue={(value: string) =>
                setSelectSearchValue(value)
              }
              onChange={(selected: { value: string; label: string }) => {
                field.onChange(selected.value);
                onChange?.(selected);
              }}
              placeholder={placeholder || "Select " + selectLabel}
            />
          );
        }}
      />

      <InputAdminError errors={errors} inputname={name} />
    </div>
  );
};

export default FormAdminSelectStateValue;
