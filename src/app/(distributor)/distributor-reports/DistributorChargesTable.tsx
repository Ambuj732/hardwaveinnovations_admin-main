"use client";
import React, { useMemo } from "react";
import TableRows from "../_DistComponents/distributorlayouts/distributortable/TableRows";
import TableBodyWrapperDistributor, {
  headerProps,
} from "../_DistComponents/distributorlayouts/distributortable/TableBodyWrapperDistributor";

const chargesHeaders = [
  { label: "sr.no", width: "w-[50px]" },
  { label: "Date" },
  { label: "service provider name" },
  { label: "gst" },
  { label: "effective wallet" },
  { label: "effective amt" },
];

const DistributorChargesTable = ({
  loading,
  allData,
}: {
  loading: boolean;
  allData: Record<string, string>[];
}) => {
  const ChargesRow = useMemo(() => {
    return allData.map((data: Record<string, string>) => {
      const rowValues = [
        data.custom_index,
        data.transaction_date,
        data?.service_provider_name,
        <>
          <p>{data?.gl_tax_amt + ` (${data?.gl_tax_rate}%)`}</p>
        </>,
        data?.effective_wallet,
        <span
          key={data?.custom_index}
          className={`${
            data?.effective_type === "DR" ? "text-red-600" : "text-green-600"
          }`}
        >
          {Number(data.effective_amt) > 0
            ? data?.effective_type === "DR"
              ? "-"
              : "+"
            : "--"}
          {Number(data.effective_amt)}
        </span>,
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
              totalHeaders={chargesHeaders.length}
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
        hsnHeader={chargesHeaders as headerProps[]}
      >
        {ChargesRow}
      </TableBodyWrapperDistributor>
    </>
  );
};

export default DistributorChargesTable;
