import React, { useMemo } from "react";
import AdminActionButton from "../../_AdminComponent/AdminActionButton";
import TableAdminRows from "../../_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "../../_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";
// import BannerModal from "./BannerModal";

interface HsnData {
  hsnsac_id: number;
  custom_index: number;
  hsnsac_code: string;
  tax_rate: string;
  description: string;
}

interface HsnTableProps {
  allData: HsnData[];
  loading: boolean;
  setHsnModal: React.Dispatch<React.SetStateAction<boolean>>;
  setHsnItem: React.Dispatch<React.SetStateAction<HsnData>>;
  setHsnDeleteModal: React.Dispatch<React.SetStateAction<boolean>>;
}

const hsnHeader = [
  { label: "sr.no", width: "50px" },
  { label: "HSN/SAC Code" },
  { label: "Tax Rate(%)" },
  { label: "Description" },
  { label: "action", width: "80px" },
];

const HsnTable = ({
  allData,
  loading,
  setHsnModal,
  setHsnItem,
  setHsnDeleteModal,
}: HsnTableProps) => {
  const BannerRows = useMemo(() => {
    return allData.map((data) => {
      const rowValues = [
        data.custom_index,
        data.hsnsac_code,
        data.tax_rate,
        data.description,
        <AdminActionButton
          key={data?.hsnsac_id}
          onDelete={true}
          onEdit={true}
          setDeleteBtn={() => {
            setHsnDeleteModal(true);
            setHsnItem(data);
          }}
          ClickEdit={() => {
            setHsnModal(true);
            setHsnItem(data);
          }}
        />,
      ];
      return (
        <tr
          key={data?.hsnsac_id}
          className="border-collapse hover:bg-grayColor/80 border-b border-lineColor"
        >
          {rowValues.map((item: string | React.ReactNode, index: number) => (
            <TableAdminRows
              key={index}
              cell={item}
              thIndex={index}
              totalHeaders={hsnHeader.length}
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
        hsnHeader={hsnHeader as headerAdminProps[]}
      >
        {BannerRows}
      </TableBodyWrapperAdmin>
    </>
  );
};

export default HsnTable;
