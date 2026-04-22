import NoDataFound from "@/component/global/NoDataFound";
import React from "react";
import TableHeader from "./TableHeader";
import TableLoader from "@/component/global/TableLoader";
import TableLayout from "@/component/global/TableLayout";

export interface headerAdminProps {
  label: string;
  width: string | undefined;
}
interface Props {
  loader: boolean;
  dataLength: number;
  children: React.ReactNode;
  hsnHeader: headerAdminProps[];
  action?: boolean;
  dataSize?: number;
  checkedValue?: [];
  handelChangeIsChecked?: () => void;
  clsName?: string;
}

const TableBodyWrapperAdmin = ({
  clsName,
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
      <TableLayout ClassName={clsName}>
        <div className="overflow-auto h-full shadow-inner horizontal-scroll relative">
          <table
            className={`w-full ${
              loader || dataLength === 0 ? "h-full" : "h-auto"
            }`}
          >
            <thead className="w-full bg-TableHeader sticky top-0 z-10">
              <tr>
                {/* <th>
              <input
                type="checkbox"
                value=""
                checked={dataSize === checkedValue.length}
                onChange={handelChangeIsChecked}
                className="w-[13px] h-[13px] text-darkBlue border-border accent-[--border] rounded-[1px]"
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
              <TableLoader />
            ) : (
              dataLength > 0 && <tbody>{children}</tbody>
            )}
            {!loader && dataLength <= 0 && (
              <>
                <tbody className="h-full w-full ">
                  {/* <tr className="h-full">
                <td className="h-full" colSpan={hsnHeader.length}> */}
                  <NoDataFound />
                  {/* </td>
              </tr> */}
                </tbody>
              </>
            )}
          </table>
        </div>
      </TableLayout>
    </>
  );
};

export default TableBodyWrapperAdmin;
