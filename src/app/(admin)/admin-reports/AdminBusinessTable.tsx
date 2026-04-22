import React, { useMemo } from "react";

import { Status } from "@/component/global/Status";
import { ToFixedTwo } from "@/lib/utils";
import TableAdminRows from "../_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "../_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";

const businessHeaders = [
  { label: "sr.no", width: "50px" },
  { label: "Date" },
  { label: "partner name" },
  { label: "service provider name" },
  { label: "trn amt" },
  { label: "Status", width: "120px", align: "!text-center" },
];

const AdminBusinessTable = ({
  loading,
  allData,
}: {
  loading: boolean;
  allData: Record<string, string>[];
}) => {
  const BusinessRow = useMemo(() => {
    return allData.map((data: Record<string, string>) => {
      const rowValues = [
        data?.custom_index,
        data?.transaction_date,
        <>
          <p className="text-textColor text-font13 font-normal">
            {data?.retailer_name}
          </p>
          <p className="text-textColor text-font13 font-normal">
            {data?.retailer_unique_id}
          </p>
        </>,
        data?.service_provider_name,
        ToFixedTwo(data?.transaction_amount),
        <div key={data?.custom_index} className="flex items-center justify-center">
          <Status status={data?.transaction_status} key={data?.custom_index} />
        </div>,
      ];
      return (
        <tr
          key={data?.custom_index}
          className="border-collapse hover:bg-grayColor/80 border-b border-lineColor"
        >
          {rowValues.map((item: string | React.ReactNode, index: number) => (
            <TableAdminRows
              key={data?.custom_index + index}
              cell={item}
              thIndex={index}
              totalHeaders={businessHeaders.length}
            />
          ))}
        </tr>
      );
    });
  }, [allData]);

  return (
    <>
      <TableBodyWrapperAdmin
        clsName="!h-[calc(100%-222px)] md:!h-[calc(100%-243px)]"
        loader={loading}
        dataLength={allData.length}
        hsnHeader={businessHeaders as headerAdminProps[]}
      >
        {BusinessRow}
      </TableBodyWrapperAdmin>
    </>
  );
};

export default AdminBusinessTable;
