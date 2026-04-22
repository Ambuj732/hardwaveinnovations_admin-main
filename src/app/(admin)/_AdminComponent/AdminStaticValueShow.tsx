"use client";

const AdminStaticValueShow = ({
  label,
  value,
  mandatory,
}: {
  label?: string;
  value?: string;
  mandatory?: boolean;
}) => {
  return (
    <div className="w-full mb-4">
      <p className="text-font14 text-textColor mb-1 capitalize">
        {label}
        {mandatory && (
          <span className="text-redColor text-font14 ms-[2px]">*</span>
        )}
      </p>
      {/* <input
        type={type}
        placeholder={placeholder}
        disabled={disabled}
        value={value}
        className={`border ${
          errors?.[InputName]?.message ? "!border !border-red-500" : ""
        } border border-lineColor bg-transparent px-3 h-[40px] rounded-[4px] outline-none w-full text-font14 placeholder:text-textColor/30 focus:bg-lineColor/20 placeholder:capitalize disabled:bg-lineColor/30 disabled:cursor-not-allowed`}
      /> */}
      <div className="form-control !h-[39px] bg-tableHover cursor-not-allowed">
        {value || <span className="-tracking-[0.2em]">--</span>}
      </div>
    </div>
  );
};

export default AdminStaticValueShow;
