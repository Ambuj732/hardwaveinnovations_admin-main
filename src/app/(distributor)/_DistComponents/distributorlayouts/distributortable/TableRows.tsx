import React from "react";

function TableRows({
  cell,
  thIndex,
  totalHeaders,
  action = false,
  isDisabled,
}: {
  cell?: string | React.ReactNode;
  thIndex: number;
  totalHeaders: number;
  action?: boolean;
  isDisabled?: boolean;
}) {
  return (
    <td
      className={` ${
        thIndex === 0 ? "px-4 py-[6px]" : ""
      } text-left text-textColor text-font13  border-grayBorder whitespace-nowrap font-medium ${
        action && thIndex && totalHeaders
          ? thIndex === totalHeaders - 1
            ? `border-l p-0 px-0 py-0 h-full  ${
                isDisabled ? "bg-gray-100" : ""
              }`
            : "px-4 py-[6px]"
          : "px-4 py-[6px]"
      } `}
    >
      {cell || <span className="-tracking-[0.2em]">--</span>}
    </td>
  );
}

export default TableRows;
