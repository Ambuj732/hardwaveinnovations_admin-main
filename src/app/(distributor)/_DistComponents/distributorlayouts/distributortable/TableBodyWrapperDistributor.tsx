import React from "react";

import TableHeader from "./TableHeader";
import MainLoader from "./loaders/MainLoader";
import NoData from "./nodata/NoData";

export interface headerProps {
  label: string;
  width: string | undefined;
}
interface Props {
  loader: boolean;
  dataLength: number;
  children: React.ReactNode;
  hsnHeader: headerProps[];
  action?: boolean;
  dataSize?: number;
  checkedValue?: [];
  handelChangeIsChecked?: () => void;
}

const TableBodyWrapperDistributor = ({
  loader,
  dataLength,
  children,
  hsnHeader,
  action = false,
}: // dataSize,
// checkedValue = [],
// handelChangeIsChecked,
Props) => {
  return (
    <>
      <table
        className={`w-full border-collapse border-s-0 border-e-0 ${
          loader || dataLength <= 0 ? "h-full" : ""
        }`}
      >
        <thead className="!border-b border-grayBorder">
          <tr className="sticky top-0 z-[1] bg-TableHeader ">
            {/* <th>
              <input
                type="checkbox"
                value=""
                checked={dataSize === checkedValue.length}
                onChange={handelChangeIsChecked}
                className="w-[13px] h-[13px] text-redColor border-grayBorder accent-[--border] rounded-[1px]"
              />
            </th> */}
            {hsnHeader?.map((value, thIndex) => (
              <TableHeader
                key={thIndex}
                value={value}
                thIndex={thIndex}
                totalHeaders={hsnHeader.length}
                action={action}
              />
            ))}
          </tr>
        </thead>
        {loader ? (
          <tbody className="h-full w-full ">
            <tr className="h-full">
              <td className="h-full" colSpan={hsnHeader.length}>
                <MainLoader />
              </td>
            </tr>
          </tbody>
        ) : (
          dataLength > 0 && (
            <tbody className="divide-y divide-grayBorder ">{children}</tbody>
          )
        )}
        {!loader && dataLength <= 0 && (
          <tbody className="h-full w-full">
            <tr className="h-full">
              <td className="h-full" colSpan={hsnHeader.length}>
                <NoData />
              </td>
            </tr>
          </tbody>
        )}
      </table>
    </>
  );
};

export default TableBodyWrapperDistributor;

// !!!=================== do not remove this comment ===================
// <tbody className="fixed top-[45%] w-full">
//   <tr className="w-full flex justify-center items-center">
//     <td colSpan={hsnHeader.length}>
//       <div className="w-full h-full flex justify-center items-center">
//         <MainLoader />
//       </div>
//     </td>
//   </tr>
// </tbody>
// !!!=================== do not remove this comment ===================
