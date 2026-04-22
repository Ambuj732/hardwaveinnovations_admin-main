import React, { useMemo } from "react";
import TableAdminRows from "../_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "../_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";
import { ToFixedTwo } from "@/lib/utils";

interface RowProps {
  custom_index: number;
  wl_trn_dt: string;
  wl_label: string;
  effective_type: string;
  effectvie_amt: number;
  current_balance: number;
}

interface Props {
  allData: RowProps[];
  loading: boolean;
}

const WalletHeader = [
  { label: "sr.no", width: "w-[50px]" },
  { label: "Date Time" },
  { label: "Label" },
  { label: "cr" },
  { label: "dr" },
  { label: "current balance", width: "w-[150px]" },
];

const WalletTable = ({ allData, loading }: Props) => {
  const WalletRows = useMemo(() => {
    return allData.map((data) => {
      const RowsData = [
        data?.custom_index,
        data?.wl_trn_dt,
        data?.wl_label,
        <p
          key={data?.custom_index}
          className={`${
            data?.effective_type === "CR"
              ? "!text-green-600"
              : data?.effective_type === "DR"
              ? "!text-red-600"
              : ""
          }`}
        >
          {data?.effective_type === "CR" ? data?.effectvie_amt : ""}
        </p>,
        <p
          key={data?.custom_index}
          className={`${
            data?.effective_type === "CR"
              ? "!text-green-600"
              : data?.effective_type === "DR"
              ? "!text-red-600"
              : ""
          }`}
        >
          {data?.effective_type === "DR" ? data?.effectvie_amt : ""}
        </p>,
        ToFixedTwo(data?.current_balance),
      ];
      return (
        <tr
          key={data?.custom_index}
          className="border-collapse hover:bg-grayColor/80 border-b border-lineColor"
        >
          {RowsData.map((item: string | React.ReactNode, index: number) => (
            <TableAdminRows
              key={index}
              cell={item}
              thIndex={index}
              totalHeaders={WalletHeader.length}
            />
          ))}
        </tr>
      );
    });
  }, [allData]);
  return (
    <>
      {" "}
      <TableBodyWrapperAdmin
        loader={loading}
        dataLength={allData.length}
        hsnHeader={WalletHeader as headerAdminProps[]}
      >
        {WalletRows}
      </TableBodyWrapperAdmin>
    </>
  );
};

export default WalletTable;
