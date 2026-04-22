"use client";
interface inputProps {
  label?: string;
  errors?: string;
  touched?: boolean;
  InputName?: string;
  placeholder?: string;
  disabled?: boolean;
  mandatory?: boolean;
  rows?: number;
  ClassName?: string;
}
const TextArea = ({
  label,
  errors,
  touched,
  InputName,
  placeholder,
  mandatory,
  disabled,
  rows,
  ClassName,
}: inputProps) => {
  return (
    <div className={`w-full mb-4 ${ClassName}`}>
      <p className="text-font14 text-textColor mb-1 capitalize">
        {label}
        {mandatory && (
          <span className="text-redColor text-font14 ms-[2px]">*</span>
        )}
      </p>
      <textarea
        name={InputName}
        placeholder={placeholder}
        disabled={disabled}
        rows={rows}
        className="border border-lineColor bg-transparent px-3 py-2 rounded-[4px] outline-none w-full text-font14 placeholder:text-textColor/30 focus:bg-lineColor/20 placeholder:capitalize"
      />
      {errors && touched && (
        <div className="text-redColor text-font13 mt-[2px]">{errors}</div>
      )}
    </div>
  );
};

export default TextArea;
