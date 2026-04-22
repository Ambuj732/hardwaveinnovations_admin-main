import React from "react";

function TableHeader({
  value,
  align,
  width,
}: // thIndex,
// totalHeaders,
// action,
{
  value?: {
    label: string;
    align?: string;
    width?: string | undefined;
    onClick?: () => void;
  };
  thIndex?: number;
  totalHeaders?: number;
  action?: boolean;
  width?: string | undefined;
  align?: string;
}) {
  return (
    <>
      <th
        className={`text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-start ${
          value?.align || ""
        } w-[${value?.width}]`}
        onClick={value?.onClick}
      >
        {value?.label}
      </th>
      {/* <th className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-end w-[120px]">
        Action
      </th> */}
    </>
  );
}

export default TableHeader;
