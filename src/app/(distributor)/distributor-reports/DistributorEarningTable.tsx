import React, { useMemo } from "react";
import TableRows from "../_DistComponents/distributorlayouts/distributortable/TableRows";
import { ToFixedTwo } from "@/lib/utils";
import TableBodyWrapperDistributor, {
  headerProps,
} from "../_DistComponents/distributorlayouts/distributortable/TableBodyWrapperDistributor";

const earningHeaders = [
  { label: "sr.no", width: "w-[50px]" },
  { label: "date" },
  { label: "service name" },
  { label: "service provider name" },
  { label: "effective amount" },
  { label: "effective wallet" },
  { label: "trn amount" },
  { label: "tds amount" },
];

const DistributorEarningTable = ({
  loading,
  allData,
}: {
  loading: boolean;
  allData: Record<string, string>[];
}) => {
  const EarningRow = useMemo(() => {
    return allData.map((data: Record<string, string>) => {
      const rowValues = [
        data.custom_index,
        data.gl_trn_dt,
        data?.service_name,
        data?.service_provider_name,
        <span
          key={data?.custom_index}
          className={`${
            data?.effective_type?.toString() === "DR"
              ? "text-red-600"
              : "text-green-600"
          }`}
        >
          {Number(data.effective_amt) > 0
            ? data?.effective_type?.toString() === "DR"
              ? "-"
              : "+"
            : ""}
          {ToFixedTwo(data.effective_amt)}
        </span>,
        data?.effective_wallet,
        "₹" + ToFixedTwo(data?.gl_trn_amt),
        "₹" + ToFixedTwo(data?.gl_tds_amt),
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
              totalHeaders={earningHeaders.length}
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
        hsnHeader={earningHeaders as headerProps[]}
      >
        {EarningRow}
      </TableBodyWrapperDistributor>
    </>
  );
};

export default DistributorEarningTable;
