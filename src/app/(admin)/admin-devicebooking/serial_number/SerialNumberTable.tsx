import { useMemo } from "react";
import TableAdminRows from "../../_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "../../_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";

interface CategoryData {
  ps_id: number;
  serial_number: string;
  product_name: string;
  product_id: number;
  category_id: number;
  created_at: string;
}

interface SerialNumberTableProps {
  allData: CategoryData[];
  loading: boolean;
}

const serialNumberHeader = [
  { label: "sr.no", width: "w-[50px]" },
  { label: "date" },
  { label: "product name" },
  { label: "serial number" },
];

const SerialNumberTable = ({ allData, loading }: SerialNumberTableProps) => {
  const serialRows = useMemo(() => {
    return allData.map((data, index) => {
      const rowValues = [
        data.ps_id,
        data.created_at,
        data.product_name,
        data.serial_number,
      ];
      return (
        <tr
          key={index}
          className="border-collapse hover:bg-grayColor/80 border-b border-lineColor"
        >
          {rowValues.map((item: string | React.ReactNode, index: number) => (
            <TableAdminRows
              key={index}
              cell={item}
              thIndex={index}
              totalHeaders={serialNumberHeader.length}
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
        hsnHeader={serialNumberHeader as headerAdminProps[]}
      >
        {serialRows}
      </TableBodyWrapperAdmin>
    </>
  );
};

export default SerialNumberTable;
