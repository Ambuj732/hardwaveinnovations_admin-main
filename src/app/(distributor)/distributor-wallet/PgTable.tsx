import { useMemo } from "react";
import TableRows from "../_DistComponents/distributorlayouts/distributortable/TableRows";
import { ToFixedTwo } from "@/lib/utils";
import TableBodyWrapperDistributor, {
  headerProps,
} from "../_DistComponents/distributorlayouts/distributortable/TableBodyWrapperDistributor";

const tabelHeader = [
  { label: "sr.no", width: "w-[50px]" },
  { label: "Date Time" },
  { label: "Label" },
  // { label: "Type" },
  { label: "cr" },
  { label: "dr" },
  { label: "current balance" },
];

interface Props {
  allData: PgDataType[];
  loading: boolean;
}

interface PgDataType {
  custom_index: string;
  wl_trn_dt: string;
  wl_label: string;
  action_type: string;
  effective_type: string;
  effectvie_amt: string;
  current_balance: string;
}

const PgTable = ({ allData, loading }: Props) => {
  const PgRows = useMemo(() => {
    return allData.map((data: PgDataType) => {
      const rowValues = [
        data?.custom_index,
        data?.wl_trn_dt,
        data?.wl_label,
        // data?.action_type,
        <div
          key={data?.custom_index}
          className={`text-textcolor text-font13 font-medium ${
            data?.effective_type === "DR" ? "!text-err" : "!text-green-600"
          }`}
        >
          {data?.effective_type === "CR" ? (
            <>{ToFixedTwo(data?.effectvie_amt)}</>
          ) : (
            ""
          )}
        </div>,
        <div
          key={data?.custom_index}
          className={` text-textcolor text-font13 font-medium ${
            data?.effective_type === "DR" ? "!text-err" : "!text-green-600"
          }`}
        >
          {data?.effective_type === "DR" ? (
            <>{ToFixedTwo(data?.effectvie_amt)}</>
          ) : (
            ""
          )}
        </div>,
        "₹" + ToFixedTwo(data?.current_balance),
      ];
      return (
        <tr
          key={data?.custom_index}
          className="!border-b border-grayBorder whitespace-nowrap  hover:bg-tableHover"
        >
          {rowValues.map((item: string | React.ReactNode, index: number) => (
            <TableRows
              key={`${data?.custom_index}-${index}`}
              cell={item}
              thIndex={index}
              totalHeaders={tabelHeader.length}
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
        hsnHeader={tabelHeader as headerProps[]}
      >
        {PgRows}
      </TableBodyWrapperDistributor>
    </>
  );
};

export default PgTable;
