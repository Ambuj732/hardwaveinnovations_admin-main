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
import TableAdminRows from "../_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "../_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";

interface CapitalAskData {
  custom_index: number;
  created_at: string;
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
  utr_number: string;
  payment_proof: string;
  request_status: string;
  remark: string;
  reasons: string;
  fr_id: number;
}

interface CapitalAskTableProps {
  allData: CapitalAskData[];
  loading: boolean;
}

const capitalAskHeaders = [
  { label: "sr.no", width: "50px" },
  { label: "Date time" },
  { label: "Bank Name" },
  { label: "Payment mode" },
  { label: "Amount" },
  { label: "Transaction ID / UTR" },
  { label: "Status" },
  { label: "Remark" },
  { label: "Receipt", width: "50px" },
  { label: "action", width: "80px" },
];

const CapitalAskTable = ({ allData, loading }: CapitalAskTableProps) => {
  const [imageModal, setImageModal] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const {
    setAddFundModal,
    setSelectedFundTransaction,
    setSelectedIdForDelete,
  } = AdminContext();

  const handleFundRequestEdit = (fund_request_id: number) => {
    setSelectedFundTransaction(fund_request_id);
    setAddFundModal(true);
  };

  const handleDeleteButton = (id: number) => {
    setSelectedIdForDelete(id);
  };

  const CapitalRequestRows = useMemo(() => {
    return allData.map((data) => {
      const rowValues = [
        data.custom_index,
        data.created_at,
        data.bank_detail?.bank_name,
        data?.deposite_category?.counter_deposit
          ? "Counter Deposit"
          : data?.deposite_category?.online_transaction
          ? "Online Transaction"
          : "CDM Deposit",
        ToFixedTwo(data?.deposite_amount),
        data?.transaction_id ? data.transaction_id : data?.utr_number,
        <Status key={data.custom_index} status={data?.request_status} />,
        <div key={data.custom_index} className="flex flex-col gap-1">
          {" "}
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger className="text-start ">
                {data?.remark ? (
                  // data?.remark
                  data?.remark?.length > 60 ? (
                    `${data?.remark.slice(0, 60)}...`
                  ) : (
                    data?.remark
                  )
                ) : (
                  <span className="text-text-color -tracking-[2px]">--</span>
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
                  // data?.reasons
                  data?.reasons?.length > 60 ? (
                    `${data?.reasons.slice(0, 60)}...`
                  ) : (
                    data?.reasons
                  )
                ) : (
                  <span className="text-text-color -tracking-[2px]">--</span>
                )}
              </TooltipTrigger>
              <TooltipContent className="max-w-[500px] whitespace-normal bg-white border border-border">
                <p>{data?.reasons}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>,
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
              Edit={true}
              Delete={true}
              handleEdit={() => handleFundRequestEdit(data?.fr_id)}
              handleDelete={() => handleDeleteButton(data?.fr_id)}
            />
          )}
          {data.request_status !== "PENDING" && (
            <ActionDropDown
              key={data?.fr_id}
              className="!text-gray-400 cursor-not-allowed"
              disable={true}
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
              totalHeaders={capitalAskHeaders.length}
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
        hsnHeader={capitalAskHeaders as headerAdminProps[]}
      >
        {CapitalRequestRows}
      </TableBodyWrapperAdmin>
    </>
  );
};

export default CapitalAskTable;
