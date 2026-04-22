import { Status } from "@/component/global/Status";
import useAdminGetData from "@/hooks/AdminHooks/useAdminGetData";
import { ToFixedTwo } from "@/lib/utils";
import { FileCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useMemo, useState } from "react";
import { MdLocalPrintshop } from "react-icons/md";
import { RxCross2 } from "react-icons/rx";
import TableAdminRows from "../_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "../_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";
import { TiEye } from "react-icons/ti";
import { useLocalStorage } from "usehooks-ts";

interface partnerData {
  custom_index: number;
  user: {
    id: number;
    created_at: string;
    name: string;
    parent_name: string;
    user_category: string;
    contact_no: string;
    email: string;
    total_balance: string;
    user_status: string;
    unique_id: string;
  };
}

interface KycTableProps {
  allData: partnerData[] | null;
  loading: boolean;
  fullResponse: unknown;
}

const partnerHeader = [
  { label: "sr.no", width: "w-[50px]" },
  { label: "date" },
  { label: "user name" },
  { label: "user type" },
  { label: "Contact" },
  { label: "Email ID" },
  { label: "Status" },
  { label: "action" },
];

const NewKycTable = ({
  setFundRequestOpenModal,
  setApproveRejectPayload,
  setApproveRejectMethod,
}: {
  setFundRequestOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
  setApproveRejectPayload: React.Dispatch<
    React.SetStateAction<{
      fr_id: string;
      request_status: string;
      reason: string;
    }>
  >;
  setApproveRejectMethod: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const router = useRouter();
  const [{}, setStatusFilter] = useLocalStorage("status_filter", "");

  const { allData, loading, fullResponse } = useAdminGetData({
    URL: "admin_hub/users/user/",
    payload: {
      status_filter: "KYC_UNDER_PROCESS",
      page: 1,
      page_size: 5,
    },
  }) as KycTableProps;

  const KycDeatilRows = useMemo(() => {
    return allData?.map((data) => {
      const rowValues = [
        data?.custom_index,
        data?.user?.created_at,
        // data?.user?.name,
        <>
          <p>{data?.user?.name}</p>
          <p>{data?.user?.unique_id}</p>
        </>,
        data?.user?.user_category,
        data?.user?.contact_no,
        data?.user?.email,
        // data?.user?.total_balance,
        <Status
          key={data.custom_index}
          className="!max-w-[150px]"
          status={data?.user?.user_status}
        />,
        <div
          key={data.custom_index}
          className="flex justify-center items-center"
        >
          <TiEye
            className={`text-font20  ${
              data?.user?.user_status !== "PENDING"
                ? "cursor-pointer text-redColor"
                : "cursor-not-allowed text-gray-400"
            }`}
            onClick={
              data?.user?.user_status !== "PENDING"
                ? () => {
                    router.push(`/admin-users/user_overview/${data?.user?.id}`);
                  }
                : undefined
            }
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
              totalHeaders={partnerHeader.length}
            />
          ))}
        </tr>
      );
    });
  }, [allData]);

  return (
    <>
      <div className="overflow-auto h-full horizontal-scroll relative">
        <div className=" w-full h-full shadow-lg relative">
          <TableBodyWrapperAdmin
            clsName="!h-full"
            loader={loading}
            dataLength={allData?.length || 0}
            hsnHeader={partnerHeader as headerAdminProps[]}
          >
            {KycDeatilRows}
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
    </>
  );
};

export default NewKycTable;
