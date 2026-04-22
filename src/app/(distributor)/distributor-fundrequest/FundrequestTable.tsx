"use client";
import React, { useMemo, useState } from "react";
import TableRows from "../_DistComponents/distributorlayouts/distributortable/TableRows";
import { EmptyDataCheck, ToFixedTwo } from "@/lib/utils";
import { FileSymlink } from "lucide-react";
import StatusComponent from "../_DistComponents/distributorlayouts/distributortable/StatusComponent";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { RiEdit2Fill } from "react-icons/ri";
import { DistributorContext } from "@/context/DistributorContext";
import TableBodyWrapperDistributor, {
  headerProps,
} from "../_DistComponents/distributorlayouts/distributortable/TableBodyWrapperDistributor";
import ImageModal from "../_DistComponents/ImageModal";

interface FundrequestRowProps {
  custom_index: number;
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
  allData: FundrequestRowProps[];
  loading: boolean;
}

const FundrequestHeader = [
  { label: "sr.no", width: "w-[50px]" },
  { label: "date" },
  { label: "Bank Name" },
  { label: "Payment mode" },
  { label: "Amount" },
  { label: "Transaction ID" },
  { label: "Transaction Receipt" },
  { label: "Status" },
  { label: "Remark" },
  { label: "Action" },
];

const FundrequestTable = ({ allData, loading }: FundrequestTableProps) => {
  const { setSelectedFundTransaction, setAddFundToggle } = DistributorContext();
  const [imageModal, setImageModal] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const handleFundRequestEdit = (fund_request_id: string) => {
    setSelectedFundTransaction(Number(fund_request_id));
    setAddFundToggle(true);
  };

  const FundrequestRows = useMemo(() => {
    return allData.map((data) => {
      const rowValues = [
        data?.custom_index,
        <>
          <p>{EmptyDataCheck(data?.created_at)}</p>
          <p>{EmptyDataCheck(data?.updated_at)}</p>
        </>,
        data?.bank_detail?.bank_name,
        data?.deposite_category?.counter_deposit
          ? "Counter Deposit"
          : data?.deposite_category?.online_transaction
          ? "Online Transaction"
          : "CDM Deposit",
        "₹" + ToFixedTwo(data?.deposite_amount),
        EmptyDataCheck(data?.transaction_id),
        <div
          key={data?.custom_index}
          className="truncate max-w-[200px] cursor-pointer"
          onClick={() => {
            setImageUrl(data?.payment_proof);
            setImageModal(true);
            // window.open(data?.payment_proof, "_blank");
          }}
        >
          <div className="flex justify-start items-center gap-2 text-redColor">
            <FileSymlink className="size-[20px] " />{" "}
            <span className="text-font12 ">Click to view</span>
          </div>
        </div>,
        <StatusComponent
          key={data?.custom_index}
          status={data?.request_status}
        />,
        <div key={data?.custom_index} className="flex flex-col">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger className="text-start ">
                {EmptyDataCheck(
                  data?.remark?.length > 60
                    ? `${data?.remark.slice(0, 60)}...`
                    : data?.remark
                )}
              </TooltipTrigger>
              <TooltipContent
                className={`max-w-[500px] whitespace-normal ${
                  data?.remark ? "bg-white border border-grayBorder" : ""
                }`}
              >
                <p>{data?.remark}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger className="text-start ">
                {EmptyDataCheck(
                  data?.reasons?.length > 60
                    ? `${data?.reasons.slice(0, 60)}...`
                    : data?.reasons
                )}
              </TooltipTrigger>
              <TooltipContent
                className={`max-w-[500px] whitespace-normal ${
                  data?.reasons ? "bg-white border border-grayBorder" : ""
                }`}
              >
                <p>{data?.reasons}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>,
        <div
          className="flex justify-center items-center "
          key={data?.custom_index}
        >
          <RiEdit2Fill
            className={`text-font20 ${
              data?.request_status === "PENDING"
                ? "cursor-pointer text-redColor"
                : "cursor-not-allowed text-grayBorder"
            }`}
            onClick={
              data?.request_status === "PENDING"
                ? () => handleFundRequestEdit(data?.fr_id)
                : undefined
            }
          />
        </div>,
      ];
      return (
        <tr
          key={data?.custom_index}
          className="!border-b border-grayBorder whitespace-nowrap  hover:bg-tableHover"
        >
          {rowValues.map((item: string | React.ReactNode, index: number) => (
            <TableRows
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
        <ImageModal
          imageUrl={imageUrl}
          onClose={() => setImageModal(false)}
          modal={imageModal}
        />
      )}
      <TableBodyWrapperDistributor
        loader={loading}
        dataLength={allData.length}
        hsnHeader={FundrequestHeader as headerProps[]}
      >
        {FundrequestRows}
      </TableBodyWrapperDistributor>
    </>
  );
};

export default FundrequestTable;
