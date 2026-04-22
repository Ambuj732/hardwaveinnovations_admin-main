import React from "react";

function TableAdminRows({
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
      className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor"
    >
      {cell || <span className="-tracking-[0.2em]">--</span>}
    </td>
  );
}

export default TableAdminRows;