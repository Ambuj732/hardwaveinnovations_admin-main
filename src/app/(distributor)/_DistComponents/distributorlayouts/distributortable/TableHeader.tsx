import React from "react";

function TableHeader({
  value,
  thIndex,
  totalHeaders,
  action,
}: {
  value?: {
    label: string;
    align?: string;
    width?: string;
    onClick?: () => void;
  };
  thIndex?: number;
  totalHeaders?: number;
  action?: boolean;
}) {
  return (
    <th
      className={` ${thIndex === 0 ? "px-4" : "px-4"} py-[7px] ${
        value?.align || "text-left"
      } text-textColor text-font13 border-grayBorder whitespace-nowrap font-semibold uppercase ${
        value?.width
      } ${value?.onClick ? "cursor-pointer" : ""} ${
        action && thIndex && totalHeaders
          ? thIndex < totalHeaders - 1
            ? ""
            : "border-l"
          : ""
      } `}
      onClick={value?.onClick}
    >
      {value?.label}
    </th>
  );
}

export default TableHeader;
