import ImageOverview from "@/component/global/ImageOverview";
import { Status } from "@/component/global/Status";
import useAdminGetData from "@/hooks/AdminHooks/useAdminGetData";
import { ToFixedTwo } from "@/lib/utils";
import { useRouter } from "next/navigation";
import React, { useMemo, useState } from "react";
import { MdLocalPrintshop } from "react-icons/md";
import { RxCheck, RxCross2 } from "react-icons/rx";
import TableAdminRows from "../_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "../_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";

interface FundrequestRowProps {
  custom_index: number;
  created_name: string;
  created_at: string;
  updated_at: string;
  bank_detail: {
    bank_name: string;
  };
  deposite_category: {
    counter_deposit: boolean;
    online_transaction: boolean;
  };
  deposite_amount: string;
  transaction_id: string;
  payment_proof: string;
  request_status: string;
  remark: string;
  reasons: string;
  fr_id: string;
}

interface FundrequestTableProps {
  allData: FundrequestRowProps[] | null;
  loading: boolean;
  fullResponse: unknown;
}

const FundrequestHeader = [
  { label: "sr.no", width: "w-[50px]" },
  { label: "date" },
  { label: "name" },
  { label: "transaction" },
  { label: "bank Details" },
  // { label: "deposit type" },
  // { label: "transaction id" },
  { label: "receipt" },
  { label: "Status" },
  { label: "Action" },
];

const FundRequestTable = ({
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
  const [imageModal, setImageModal] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const { allData, loading, fullResponse } = useAdminGetData({
    URL: "admin_hub/retailers/fund-request/",
    payload: {
      status_filter: "PENDING",
      page: 1,
      page_size: 5,
    },
  }) as FundrequestTableProps;

  const FundrequestRows = useMemo(() => {
    return allData?.map((data) => {
      const rowValues = [
        data?.custom_index,
        data?.created_at,
        data?.created_name,
        <>
          {data?.transaction_id}
          <p>{ToFixedTwo(data?.deposite_amount)}</p>
        </>,
        <>
          <p>{data?.bank_detail?.bank_name}</p>
          <p>
            {data?.deposite_category?.counter_deposit
              ? "Counter Deposit"
              : "Online Transaction"}
          </p>
        </>,
        <div
          className="flex justify-center items-center "
          key={data?.custom_index}
          onClick={() => {
            setImageUrl(data?.payment_proof);
            setImageModal(true);
            // window.open(data?.payment_proof, "_blank");
          }}
        >
          <MdLocalPrintshop className="cursor-pointer text-redColor text-font22" />
        </div>,
        <Status key={data?.custom_index} status={data?.request_status} />,
        <div
          className="flex justify-center items-center "
          key={data?.custom_index}
        >
          <RxCross2
            className={`rounded-[2px] p-1 text-[25px] cursor-pointer text-err border border-line-borderblue hover:bg-err hover:text-white`}
            onClick={(e: React.MouseEvent) => {
              e.stopPropagation();
              setApproveRejectMethod("Reject");
              setApproveRejectPayload({
                reason: "",
                fr_id: data.fr_id,
                request_status: "REJECTED",
              });
              setFundRequestOpenModal(true);
            }}
          />
          <RxCheck
            className={`rounded-[2px] p-1 text-[25px] cursor-pointer text-greenBlueish border border-l-0 border-line-borderblue hover:bg-greenBlueish hover:text-white`}
            onClick={(e: React.MouseEvent) => {
              e.stopPropagation();
              setApproveRejectMethod("Approve");
              setApproveRejectPayload({
                fr_id: data.fr_id as string,
                request_status: "APPROVED",
                reason: "",
              });
              setFundRequestOpenModal(true);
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
              totalHeaders={FundrequestHeader.length}
            />
          ))}
        </tr>
      );
    });
  }, [allData]);

  return (
    <>
      {imageModal && (
        <ImageOverview
          imageUrl={imageUrl}
          imgOverview={imageModal}
          setImgOverview={setImageModal}
        />
      )}
      <div className="overflow-auto h-full horizontal-scroll relative">
        <div className="w-full h-full shadow-lg relative">
          <TableBodyWrapperAdmin
            clsName="!h-full"
            loader={loading}
            dataLength={allData?.length || 0}
            hsnHeader={FundrequestHeader as headerAdminProps[]}
          >
            {FundrequestRows}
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
          {((fullResponse as unknown as { data: { total_items: number } })?.data
            ?.total_items || 0) > 5 && (
            <div className="flex justify-end items-center gap-2 min-h-[37px]">
              <button
                type="button"
                className="cursor-pointer font-semibold capitalize text-redColor inline-flex underline-offset-2 underline"
                onClick={() => {
                  router.push("/admin-managefunds/capital_request");
                }}
              >
                view all
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default FundRequestTable;
