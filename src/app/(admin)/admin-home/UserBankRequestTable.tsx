import { handleBankApproveReject } from "@/apis/adminApis/users/AddusersApis";
import ActionDropDown from "@/component/global/ActionDropDown";
import { Status } from "@/component/global/Status";
import { AdminContext } from "@/context/AdminContext";
import useAdminGetData from "@/hooks/AdminHooks/useAdminGetData";
import { useRouter } from "next/navigation";
import React, { useMemo } from "react";
import toast from "react-hot-toast";
import TableAdminRows from "../_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "../_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";

interface FundrequestRowProps {
  custom_index: number;
  rbd_id: string;
  bank_name: string;
  branch_name: string;
  account_type: string;
  account_number: string;
  ifsc_code: string;
  rbd_status: string;
}

interface UserBankRequestTableProps {
  allData: FundrequestRowProps[] | null;
  loading: boolean;
  fullResponse: unknown;
}

const BankListHeader = [
  { label: "sr.no", width: "w-[50px]" },
  { label: "bank Name" },
  { label: "branch name" },
  { label: "account type" },
  { label: "account number" },
  { label: "ifsc code" },
  { label: "status" },
  { label: "action" },
];

const UserBankRequestTable = () => {
  const { setAdminWalletChange } = AdminContext();
  const router = useRouter();

  const { allData, loading, fullResponse } = useAdminGetData({
    URL: "admin_hub/retailer/bank/details/",
    payload: {
      rbd_status: "PENDING",
      page: 1,
      page_size: 5,
    },
  }) as UserBankRequestTableProps;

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

  const BankListRows = useMemo(() => {
    return allData?.map((data) => {
      const rowValues = [
        data?.custom_index,
        // data?.rbd_id,
        data?.bank_name,
        data?.branch_name,
        data?.account_type,
        data?.account_number,
        data?.ifsc_code,
        <Status key={data?.rbd_id} status={data?.rbd_status} />,
        <div key={data?.rbd_id} className="flex items-center justify-center">
          <ActionDropDown
            key={data?.rbd_id}
            Approve={true}
            Reject={true}
            handleApprove={() => {
              handleApprove(data?.rbd_id);
            }}
            handleReject={() => {
              handleReject(data?.rbd_id);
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
              totalHeaders={BankListHeader.length}
            />
          ))}
        </tr>
      );
    });
  }, [allData]);

  return (
    <>
      <div className="w-full h-full shadow-inner relative">
        <div className="overflow-auto h-full horizontal-scroll relative">
          <div className=" w-full h-full shadow-lg relative">
            <TableBodyWrapperAdmin
              clsName="!h-full"
              loader={loading}
              dataLength={allData?.length || 0}
              hsnHeader={BankListHeader as headerAdminProps[]}
            >
              {BankListRows}
            </TableBodyWrapperAdmin>
          </div>
        </div>

        {allData && allData?.length >= 0 && (
          <div className="flex justify-between items-center border-x-0 border-t border-lineColor px-2 md:px-3 py-1 bg-white">
            <div className="sm:block sm:opacity-100 text-start hidden">
              <p className="text-font14 font-normal text-textColor py-2">
                Showing {allData?.length} of{" "}
                {
                  (fullResponse as unknown as { data: { total_items: number } })
                    ?.data?.total_items
                }
              </p>
            </div>
            <div className="flex justify-end items-center gap-2 min-h-[37px]">
              <button
                type="button"
                className="cursor-pointer capitalize text-black inline-flex justify-center underline-offset-2 underline hover:text-redColor items-center text-small"
                onClick={() => {
                  router.push("/admin-managefunds/capital_request");
                }}
              >
                view all
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default UserBankRequestTable;
