import { useMemo } from "react";
import TableAdminRows from "../../_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "../../_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";

interface CategoryData {
  dc_id: string;
  created_at: string;
  name: string;
  parent_name: string;
  description: string;
}

interface CategoryTableProps {
  allData: CategoryData[];
  loading: boolean;
}

const CategoryHeader = [
  { label: "sr.no", width: "w-[50px]" },
  { label: "date" },
  { label: "name" },
  { label: "parent name" },
  { label: "description" },
];

const CategoryTable = ({ allData, loading }: CategoryTableProps) => {
  const CategoryRows = useMemo(() => {
    return allData.map((data) => {
      const rowValues = [
        data.dc_id,
        data.created_at,
        data.name,
        data.parent_name,
        data.description,
      ];
      return (
        <tr
          key={data?.dc_id}
          className="border-collapse hover:bg-grayColor/80 border-b border-lineColor"
        >
          {rowValues.map((item: string | React.ReactNode, index: number) => (
            <TableAdminRows
              key={index}
              cell={item}
              thIndex={index}
              totalHeaders={CategoryHeader.length}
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
        hsnHeader={CategoryHeader as headerAdminProps[]}
      >
        {CategoryRows}
      </TableBodyWrapperAdmin>
    </>
  );
};

export default CategoryTable;
