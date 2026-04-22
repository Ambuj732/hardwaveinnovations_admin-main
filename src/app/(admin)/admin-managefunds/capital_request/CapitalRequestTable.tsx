import ActionDropDown from "@/component/global/ActionDropDown";
import ImageOverview from "@/component/global/ImageOverview";
import { Status } from "@/component/global/Status";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { AdminContext } from "@/context/AdminContext";
import { EmptyDataCheck, ToFixedTwo } from "@/lib/utils";
import { useMemo, useState } from "react";
import { MdLocalPrintshop } from "react-icons/md";
import TableAdminRows from "../../_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "../../_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";

interface CapitalRequestData {
  custom_index: number;
  created_at: string;
  updated_at: string;
  created_name: string;
  created_unique_id: string;
  bank_detail: {
    bank_name: string;
  };
  deposite_category: {
    counter_deposit: boolean;
    cdm_deposit: boolean;
    online_transaction: boolean;
  };
  deposite_amount: string;
  transaction_id: string;
  remark: string;
  reasons: string;
  request_status: string;
  payment_proof: string;
  fr_id: string;
  main_wallet: string;
}

interface CapitalRequestTableProps {
  allData: CapitalRequestData[];
  loading: boolean;
}

const FundRequestHeader = [
  { label: "sr.no", width: "50px" },
  { label: "date" },
  { label: "Name" },
  { label: "Bank Name" },
  { label: "Payment mode" },
  { label: "Amount" },
  { label: "main wallet" },
  { label: "trn ID" },
  { label: "Remark" },
  { label: "Status" },
  { label: "Receipt" },
  { label: "Action", width: "80px" },
];

const CapitalRequestTable = ({
  allData,
  loading,
}: CapitalRequestTableProps) => {
  const [imageModal, setImageModal] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const {
    ApproveRejectPayload,
    setApproveRejectPayload,
    setApproveRejectMethod,
    setApproveRejectToggle,
  } = AdminContext();

  const CapitalRequestRows = useMemo(() => {
    return allData.map((data) => {
      const rowValues = [
        data.custom_index,
        <>
          <p>{EmptyDataCheck(data?.created_at)}</p>{" "}
          <p>{EmptyDataCheck(data?.updated_at)}</p>
        </>,
        <>
          {" "}
          <p>{EmptyDataCheck(data?.created_name)}</p>
          <p>{EmptyDataCheck(data?.created_unique_id)}</p>
        </>,
        data?.bank_detail?.bank_name,
        data?.deposite_category?.counter_deposit
          ? "Counter Deposit"
          : data?.deposite_category?.online_transaction
          ? "Online Transaction"
          : "CDM Deposit",
        "₹" + ToFixedTwo(data?.deposite_amount),
        "₹" + ToFixedTwo(data?.main_wallet),
        data?.transaction_id,
        <div key={data.custom_index} className="flex flex-col gap-1">
          {" "}
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger className="text-start ">
                {data?.remark ? (
                  data?.remark?.length > 60 ? (
                    `${data?.remark.slice(0, 60)}...`
                  ) : (
                    data?.remark
                  )
                ) : (
                  <span className="text-textColor -tracking-[2px]">--</span>
                )}
              </TooltipTrigger>
              <TooltipContent className="max-w-[500px] whitespace-normal bg-white border border-border">
                <p>{data?.remark}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger className="text-start ">
                {data?.reasons ? (
                  data?.reasons?.length > 60 ? (
                    `${data?.reasons.slice(0, 60)}...`
                  ) : (
                    data?.reasons
                  )
                ) : (
                  <span className="text-textColor -tracking-[2px]">--</span>
                )}
              </TooltipTrigger>
              <TooltipContent className="max-w-[500px] whitespace-normal bg-white border border-border">
                <p>{data?.reasons}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>,
        <Status key={data.custom_index} status={data?.request_status} />,
        <div
          className="flex justify-center items-center "
          key={data?.custom_index}
          onClick={() => {
            setImageUrl(data?.payment_proof);
            setImageModal(true);
            // window.open(data?.payment_proof, "_blank");
          }}
        >
          <MdLocalPrintshop className="cursor-pointer text-redColor text-font20" />
        </div>,
        <div
          key={data?.custom_index}
          className="flex items-center justify-center"
        >
          {data.request_status === "PENDING" && (
            <ActionDropDown
              key={data?.fr_id}
              Approve={true}
              Reject={true}
              handleApprove={() => {
                //   handleDeleteClick(item.fr_id);
                setApproveRejectMethod("Approve");
                setApproveRejectPayload({
                  ...ApproveRejectPayload,
                  fr_id: data.fr_id,
                  request_status: "APPROVED",
                });
                setApproveRejectToggle(true);
              }}
              handleReject={() => {
                //   handleDeleteClick(item.fr_id);
                setApproveRejectMethod("Reject");
                setApproveRejectPayload({
                  ...ApproveRejectPayload,
                  fr_id: data.fr_id,
                  request_status: "REJECTED",
                });
                setApproveRejectToggle(true);
              }}
            />
          )}
          {data.request_status === "APPROVED" && (
            <ActionDropDown
              key={data?.fr_id}
              Reversed={true}
              handleReversed={() => {
                setApproveRejectMethod("Reverse");
                setApproveRejectPayload({
                  ...ApproveRejectPayload,
                  fr_id: data.fr_id,
                  request_status: "REVERSED",
                });
                setApproveRejectToggle(true);
              }}
            />
          )}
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
              totalHeaders={FundRequestHeader.length}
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
      <TableBodyWrapperAdmin
        loader={loading}
        dataLength={allData.length}
        hsnHeader={FundRequestHeader as headerAdminProps[]}
      >
        {CapitalRequestRows}
      </TableBodyWrapperAdmin>
    </>
  );
};

export default CapitalRequestTable;
