import React from "react";

interface Props {
  label: string;
  placeholder: string;
  handleChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  value?: string;
  mandatory?: boolean;
}

const FormInputHandel = ({
  placeholder,
  label,
  handleChange,
  value,
  mandatory = false,
}: Props) => {
  return (
    <>
      <div className="w-full mb-4">
        <p className="text-font14 text-textColor mb-1 capitalize">
          {label}
          {mandatory && (
            <span className="text-redColor text-font14 ms-[2px]">*</span>
          )}
        </p>
        <input
          type="number"
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          className={`border border-lineColor bg-transparent px-3 h-[40px] rounded-[4px] outline-none w-full text-font14 placeholder:text-textColor/30 focus:bg-lineColor/20 placeholder:capitalize disabled:bg-lineColor/30 disabled:cursor-not-allowed`}
        />
      </div>
    </>
  );
};

export default FormInputHandel;
