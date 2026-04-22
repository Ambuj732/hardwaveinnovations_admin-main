import React, { useMemo } from "react";
import AdminActionButton from "../../_AdminComponent/AdminActionButton";
import TableAdminRows from "../../_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "../../_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";
import { useRouter } from "next/navigation";

interface RowsProps {
  custom_index: number;
  bank_details_id: string;
  bank_name: string;
  branch_name: string;
  account_number: string;
  account_type: string;
  ifsc_code: string;
  deposite_category: {
    cdm_deposit: boolean;
    counter_deposit: boolean;
    online_transaction: boolean;
  };
}

interface Props {
  allData: RowsProps[];
  loading: boolean;
  SetDeleteModal: React.Dispatch<React.SetStateAction<boolean>>;
  SetDeleteId: React.Dispatch<React.SetStateAction<string>>;
}

const BankListHeader = [
  { label: "sr.no", width: "50px" },
  { label: "Bank Name" },
  { label: "Branch Name" },
  { label: "Acc Number" },
  { label: "Account Type" },
  { label: "IFCS Code" },
  { label: "Deposit Category" },
  { label: "Action", width: "80px" },
];

const BankLIstTable = ({
  allData,
  loading,
  SetDeleteModal,
  SetDeleteId,
}: Props) => {
  const router = useRouter();
  const BankListRows = useMemo(() => {
    return allData.map((data, index) => {
      const rowValues = [
        data?.custom_index,
        data?.bank_name,
        data?.branch_name,
        data?.account_number,
        data?.account_type,
        data?.ifsc_code,
        <>
          <p>{data?.deposite_category.cdm_deposit && "CDM Deposit"}</p>
          <p>{data?.deposite_category.counter_deposit && "Counter Deposit"}</p>
          <p>
            {data?.deposite_category.online_transaction && "Online Transaction"}
          </p>
        </>,
        <AdminActionButton
          key={data?.custom_index}
          onDelete={true}
          onEdit={true}
          setDeleteBtn={() => {
            SetDeleteModal(true);
            SetDeleteId(data?.bank_details_id);
          }}
          ClickEdit={() => {
            router.push(
              `/admin-managefunds/bank_list/bankform/${data?.bank_details_id}`
            );
          }}
        />,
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
              totalHeaders={BankListHeader.length}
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
        hsnHeader={BankListHeader as headerAdminProps[]}
      >
        {BankListRows}
      </TableBodyWrapperAdmin>
    </>
  );
};

export default BankLIstTable;
