import React, { useMemo } from "react";

import { IoCaretDown, IoCaretForwardOutline } from "react-icons/io5";
import TableAdminRows from "../_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "../_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";

const businessHeaders = [
  { label: "sr.no", width: "50px" },
  { label: "Date" },
  { label: "user name", width: "200px" },
  { label: "user id", width: "120px", align: "!text-center" },
];

const AdminServiceRetailerTable = ({
  loading,
  allData,
}: {
  loading: boolean;
  allData: Record<string, string>[];
}) => {
  const [userid, setUserid] = React.useState<string>("");

  const BusinessRow = useMemo(() => {
    return allData.map((data: Record<string, string>) => {
      const rowValues = [
        data?.custom_index,
        data?.transaction_date,
        <div
          key={data?.custom_index}
          className="flex justify-between items-center gap-2"
        >
          <p>{data?.name}</p>
          {data?.assigned_services?.length > 0 && (
            <p>
              {String(userid) === String(data?.unique_id) ? (
                <IoCaretForwardOutline />
              ) : (
                <IoCaretDown />
              )}
            </p>
          )}
        </div>,
        data?.unique_id,
      ];
      return (
        <>
          <tr
            key={data?.custom_index}
            onClick={
              data?.assigned_services?.length > 0
                ? () => {
                    if (String(userid) === String(data?.unique_id)) {
                      setUserid("");
                    } else {
                      setUserid(data?.unique_id);
                    }
                  }
                : () => {}
            }
            className={`border-collapse hover:bg-grayColor/80 border-b border-lineColor  ${
              String(userid) === String(data?.unique_id)
                ? "bg-redColor !text-white text-font14"
                : " hover:bg-TableHeader"
            } ${
              data?.assigned_services?.length > 0
                ? "cursor-pointer"
                : "not-allowed cursor-not-allowed"
            }`}
          >
            {rowValues.map((item: string | React.ReactNode, index: number) => (
              <TableAdminRows
                key={data?.custom_index + index}
                cell={item}
                thIndex={index}
                totalHeaders={businessHeaders.length}
                // tdClass={
                //   String(userid) === String(data?.unique_id)
                //     ? "bg-darkBlue !text-white font-semibold"
                //     : ""
                // }
              />
            ))}
          </tr>
          {String(userid) === String(data?.unique_id) && (
            <tr className="border-collapse hover:bg-grayColor/80 border-b border-lineColor">
              <td></td>
              <td></td>
              <td className="max-w-[600px] p-2">
                {data?.assigned_services?.length > 0 && (
                  <div className=" flex flex-wrap gap-2 p-2 ">
                    {(
                      data as unknown as { assigned_services: [] }
                    )?.assigned_services?.map((item: string, index: number) => (
                      <span
                        key={index}
                        className="px-2 py-1 border border-black rounded-xs text-textColor font-medium text-font12"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}
              </td>
              <td></td>
            </tr>
          )}
        </>
      );
    });
  }, [allData, userid]);

  return (
    <>
      <TableBodyWrapperAdmin
        loader={loading}
        dataLength={allData.length}
        hsnHeader={businessHeaders as headerAdminProps[]}
        clsName="!h-[calc(100%-222px)] md:!h-[calc(100%-243px)]"
      >
        {BusinessRow}
      </TableBodyWrapperAdmin>
    </>
  );
};

export default AdminServiceRetailerTable;
