import React, { useMemo } from "react";
import StatusComponent from "../_DistComponents/distributorlayouts/distributortable/StatusComponent";
import TableRows from "../_DistComponents/distributorlayouts/distributortable/TableRows";

import { ToFixedTwo } from "@/lib/utils";
import TableBodyWrapperDistributor, { headerProps } from "../_DistComponents/distributorlayouts/distributortable/TableBodyWrapperDistributor";

const businessHeaders = [
  { label: "sr.no", width: "w-[50px]" },
  { label: "Date" },
  { label: "partner name" },
  { label: "service provider name" },
  { label: "trn amt" },
  { label: "Status" },
];

const DistributorBusinessTable = ({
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
          <p>{data?.retailer_name}</p>
          <p>{data?.retailer_unique_id}</p>
        </>,
        data?.service_provider_name,
        "₹" + ToFixedTwo(data?.transaction_amount),
        <StatusComponent
          status={data?.transaction_status}
          key={data?.custom_index}
        />,
      ];
      return (
        <tr
          key={data?.custom_index}
          className="!border-b !border-grayBorder whitespace-nowrap  hover:bg-tableHover"
        >
          {rowValues.map((item: string | React.ReactNode, index: number) => (
            <TableRows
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
      <TableBodyWrapperDistributor
        loader={loading}
        dataLength={allData.length}
        hsnHeader={businessHeaders as headerProps[]}
      >
        {BusinessRow}
      </TableBodyWrapperDistributor>
    </>
  );
};

export default DistributorBusinessTable;
