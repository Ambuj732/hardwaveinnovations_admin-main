import { handleBankApproveReject } from "@/apis/adminApis/users/AddusersApis";
import AdminStatusComponent from "@/app/(admin)/_AdminComponent/adminLayout/table/AdminStatusComponent";
import TableAdminRows from "@/app/(admin)/_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "@/app/(admin)/_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";
import ActionDistributorDropDown from "@/app/(distributor)/_DistComponents/distributorlayouts/distributortable/dropDowns/ActionDistributorDropDown";
import { AdminContext } from "@/context/AdminContext";
import { ToUpperCase } from "@/lib/utils";
import React, { useMemo } from "react";
import toast from "react-hot-toast";

const BankListHeader = [
  { label: "sr.no", width: "w-[50px]" },
  { label: "bank Name" },
  { label: "branch name" },
  { label: "account type" },
  { label: "account number" },
  { label: "ifsc code" },
  { label: "status", width: "w-[95px]" },
  { label: "action", width: "w-[50px]" },
];

interface serviceData {
  custom_index: number;
  rbd_id: string;
  bank_name: string;
  branch_name: string;
  account_type: string;
  account_number: string;
  ifsc_code: string;
  rbd_status: string;
}

const BankTable = ({
  allData,
  loading,
}: {
  allData: serviceData[];
  loading: boolean;
}) => {
  const { setAdminWalletChange } = AdminContext();

  const handleApprove = async (id: string) => {
    const formData = new FormData();
    formData.append("rbd_id", `${id}`);
    formData.append("rbd_status", "APPROVED");

    const response = await handleBankApproveReject(formData);

    if (response?.status === "success") {
      toast.success(response.message || response.msg);
      setAdminWalletChange(new Date().toString());
    } else {
      toast.error(response?.msg || response.message);
    }
  };

  const handleReject = async (id: string) => {
    const formData = new FormData();
    formData.append("rbd_id", `${id}`);
    formData.append("rbd_status", "REJECTED");

    const response = await handleBankApproveReject(formData);

    if (response?.status === "success") {
      toast.success(response.message || response.msg);
      setAdminWalletChange(new Date().toString());
    } else {
      toast.error(response?.msg || response.message);
    }
  };

  const ServiceRows = useMemo(() => {
    return allData.map((data: serviceData) => {
      const rowValues = [
        data?.custom_index,
        // data?.rbd_id,
        data?.bank_name,
        data?.branch_name,
        data?.account_type,
        data?.account_number,
        ToUpperCase(data?.ifsc_code),
        <AdminStatusComponent key={data?.rbd_id} status={data?.rbd_status} />,
        <ActionDistributorDropDown
          key={data?.rbd_id}
          index={data?.custom_index}
          dataSize={allData?.length}
          handelViewClick={
            data?.rbd_status !== "APPROVED"
              ? () => {
                handleApprove(data?.rbd_id);
              }
              : undefined
          }
          viewValue="approve"
          ExtraValue="reject"
          handleExtraClick={
            data?.rbd_status !== "REJECTED"
              ? () => {
                handleReject(data?.rbd_id);
              }
              : undefined
          }
        />,
      ];
      return (
        <tr
          key={data?.custom_index}
          className="!border-b border-border whitespace-nowrap  hover:bg-tableHover"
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
        clsName="md:!h-[calc(100%-100px)]"
      >
        {ServiceRows}
      </TableBodyWrapperAdmin>
    </>
  );
};

export default BankTable;
