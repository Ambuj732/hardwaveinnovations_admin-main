import { useMemo } from "react";
import AdminSwitchToggleButton from "../_AdminComponent/AdminSwitchToggleButton";
import AdminActionButton from "../_AdminComponent/AdminActionButton";
import TableAdminRows from "../_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "../_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";

interface GlobalBankData {
  gb_id: number;
  custom_index: number;
  created_at: string;
  bank_name: string;
  bank_short_name: string;
  bank_global_ifsc: string;
  dmt_fino_id: string;
  dmt_nsdl_id: string;
  dmt_airtel_id: string;
  fd_request: boolean;
  cf_payout: boolean;
  is_deactive: boolean;
}

interface GlobalBankTableProps {
  allData: GlobalBankData[];
  loading: boolean;
  setAllData: React.Dispatch<
    React.SetStateAction<Record<string, string | boolean>[]>
  >;
  setUpdateItem: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
}

const GlobalBankHeader = [
  { label: "sr.no" },
  // { label: "date" },
  { label: "Bank Name" },
  { label: "bank short name" },
  { label: "bank ifsc" },
  { label: "dmt fino id" },
  { label: "dmt nsdl id" },
  { label: "dmt airtel id" },
  { label: "fd request", width: "80px", align: "!text-center" },
  { label: "cf", width: "80px", align: "!text-center" },
  { label: "on / off", width: "80px", align: "!text-center" },
  { label: "action", width: "80px" },
];

const GlobalBankTable = ({
  allData,
  loading,
  setAllData,
  setUpdateItem,
  setModal,
}: GlobalBankTableProps) => {
  const GlobalBankRows = useMemo(() => {
    return allData.map((data) => {
      const rowValues = [
        data.custom_index,
        // data.created_at,
        data.bank_name,
        data?.bank_short_name,
        data?.bank_global_ifsc,
        data?.dmt_fino_id,
        data?.dmt_nsdl_id,
        data?.dmt_airtel_id,
        <div
          key={data?.custom_index}
          className="flex items-center justify-center w-full"
        >
          <AdminSwitchToggleButton
            key={data?.custom_index}
            id={data.gb_id?.toString()}
            idKey="gb_id"
            isdeactive={!data?.fd_request}
            url="admin_hub/master/global-bank/"
            setData={setAllData}
            extrakey="fd_request"
            extraValue="fd_request"
          />
        </div>,
        <div
          key={data?.custom_index}
          className="flex items-center justify-center w-full"
        >
          <AdminSwitchToggleButton
            key={data?.custom_index}
            id={data.gb_id?.toString()}
            idKey="gb_id"
            isdeactive={!data?.cf_payout}
            url="admin_hub/master/global-bank/"
            setData={setAllData}
            extrakey="cf_payout"
            extraValue="cf_payout"
          />
        </div>,
        <div
          key={data?.custom_index}
          className="flex items-center justify-center w-full"
        >
          <AdminSwitchToggleButton
            key={data?.custom_index}
            id={data.gb_id?.toString()}
            idKey="gb_id"
            isdeactive={!data?.is_deactive}
            url="admin_hub/master/global-bank/"
            setData={setAllData}
          />
        </div>,
        <div
          key={data?.custom_index}
          className="flex items-center justify-center w-full"
        >
          <AdminActionButton
            key={data?.custom_index}
            onEdit={true}
            ClickEdit={() => {
              setUpdateItem(data as unknown as Record<string, string>);
              setModal(true);
            }}
          />
        </div>,
      ];
      return (
        <tr
          key={data?.custom_index}
          className="border-collapse hover:bg-grayColor/80 border-b border-lineColor"
        >
          {rowValues.map((item: string | React.ReactNode, index: number) => (
            <TableAdminRows
              key={index}
              cell={item}
              thIndex={index}
              totalHeaders={GlobalBankHeader.length}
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
        hsnHeader={GlobalBankHeader as headerAdminProps[]}
      >
        {GlobalBankRows}
      </TableBodyWrapperAdmin>
    </>
  );
};

export default GlobalBankTable;
