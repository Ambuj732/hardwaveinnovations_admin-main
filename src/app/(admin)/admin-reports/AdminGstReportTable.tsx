import React, { useMemo } from "react";
import { ToFixedTwo } from "@/lib/utils";
import TableAdminRows from "../_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "../_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";

const businessHeaders = [
  { label: "sr.no", width: "50px" },
  { label: "Date" },
  { label: "effective type" },
  { label: "effective amount" },
  { label: "tax rate" },
  { label: "tax amount" },
  { label: "effective wallet", width: "120px", align: "!text-center" },
];

const AdminGstReportTable = ({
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
        (data?.gl_trn as unknown as { gl_trn_dt: string })?.gl_trn_dt,
        (data?.gl_trn as unknown as { effective_type: string })?.effective_type,
        ToFixedTwo(
          (data?.gl_trn as unknown as { effectvie_amt: string })?.effectvie_amt
        ),
        ToFixedTwo(
          (data?.gl_trn as unknown as { gl_tax_rate: string })?.gl_tax_rate
        ),

        ToFixedTwo(
          (data?.gl_trn as unknown as { gl_tax_amt: string })?.gl_tax_amt
        ),
        (data?.gl_trn as unknown as { effectvie_wallet: string })
          ?.effectvie_wallet,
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
        loader={loading}
        dataLength={allData.length}
        hsnHeader={businessHeaders as headerAdminProps[]}
      >
        {BusinessRow}
      </TableBodyWrapperAdmin>
    </>
  );
};

export default AdminGstReportTable;
