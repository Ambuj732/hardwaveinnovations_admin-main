import React, { useMemo } from "react";
import TableRows from "../_DistComponents/distributorlayouts/distributortable/TableRows";
import StatusComponent from "../_DistComponents/distributorlayouts/distributortable/StatusComponent";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { FaGripLines } from "react-icons/fa6";
import { handleBalanceRequestModal } from "@/apis/distributorApis/BalanceRequestApis";
import { DistributorContext } from "@/context/DistributorContext";
import toast from "react-hot-toast";
import { ToFixedTwo } from "@/lib/utils";
import TableBodyWrapperDistributor, {
  headerProps,
} from "../_DistComponents/distributorlayouts/distributortable/TableBodyWrapperDistributor";

const BalanceRequestHeader = [
  { label: "sr.no", width: "w-[50px]" },
  { label: "Date" },
  { label: "user" },
  { label: "label" },
  { label: "Transaction amount" },
  { label: "settle cash" },
  { label: "Status" },
  { label: "Action", width: "w-[50px]" },
];

interface balanceRequestRowProps {
  custom_index: number;
  bt_trn_dt: string;
  user_name: string;
  user_unique_id: string;
  current_balance: string;
  wl_label: string;
  bt_amount: string;
  is_settle_with_cash: boolean;
  bt_trn_status: string;
  bt_id: string;
}

const BalanceRequestTable = ({
  allData,
  loading,
  setRejectModal,
  setSelectedData,
  setAcceptModal,
}: {
  allData: balanceRequestRowProps[];
  loading: boolean;
  setRejectModal: React.Dispatch<React.SetStateAction<boolean>>;
  setSelectedData: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  setAcceptModal: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const { setDistributorWalletChange } = DistributorContext();

  const handleActionClick = async (
    data: balanceRequestRowProps,
    status: string
  ) => {
    const formData = new FormData();
    formData.append("transaction_id", data?.bt_id);
    formData.append("action", status.toLowerCase());

    const response = await handleBalanceRequestModal(formData);

    if (response?.status === "success") {
      toast.success(response.message);
      setDistributorWalletChange(String(new Date()));
    } else {
      toast.error(response?.message);
    }
  };

  const topupRows = useMemo(() => {
    return allData.map((data: balanceRequestRowProps) => {
      const rowValues = [
        data?.custom_index,
        data?.bt_trn_dt,
        <>
          <p>{data?.user_name}</p>
          <p>{data?.user_unique_id + " " + `₹(${data?.current_balance})`}</p>
        </>,
        data?.wl_label,
        "₹" + ToFixedTwo(data?.bt_amount),
        data?.is_settle_with_cash !== null
          ? data?.is_settle_with_cash
            ? "Yes"
            : "No"
          : "-",
        <StatusComponent
          key={data?.custom_index}
          status={data?.bt_trn_status}
        />,
        <div
          className="flex justify-center items-center "
          key={data?.custom_index}
        >
          <DropdownMenu>
            <DropdownMenuTrigger
              disabled={
                data?.bt_trn_status !== "PENDING" &&
                data?.bt_trn_status !== "GIVEN"
              }
              className=" focus:outline-none"
            >
              <div className="rounded-full  flex justify-center items-center cursor-pointer">
                <FaGripLines
                  className={`font-semibold  text-font20 ${
                    data?.bt_trn_status !== "PENDING" &&
                    data?.bt_trn_status !== "GIVEN"
                      ? "text-grayBorder cursor-not-allowed"
                      : "text-redColor cursor-pointer"
                  }`}
                />
              </div>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              className="border-grayBorder !w-[100px] !bg-white rounded-md"
            >
              {data?.bt_trn_status === "PENDING" && (
                <>
                  <DropdownMenuItem
                    onClick={() => {
                      setAcceptModal(true);
                      setSelectedData(
                        data as unknown as Record<string, string>
                      );
                      // handleActionClick(data, "approved");
                    }}
                    className="capitalize "
                  >
                    approved
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => {
                      setRejectModal(true);
                      setSelectedData(
                        data as unknown as Record<string, string>
                      );
                    }}
                    className="capitalize"
                  >
                    reject
                  </DropdownMenuItem>
                </>
              )}
              {data?.bt_trn_status === "GIVEN" && (
                <>
                  <DropdownMenuItem
                    onClick={() => {
                      // setAcceptModal(true);
                      // setSelectedData(data as unknown as Record<string, string>);
                      handleActionClick(data, "SETTLED");
                    }}
                    className="capitalize"
                  >
                    settle
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => {
                      // setAcceptModal(true);
                      // setSelectedData(data as unknown as Record<string, string>);
                      handleActionClick(data, "REVERSED");
                    }}
                    className="capitalize"
                  >
                    reverse
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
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
              totalHeaders={BalanceRequestHeader.length}
            />
          ))}
        </tr>
      );
    });
  }, [allData]);

  return (
    <>
      <TableBodyWrapperDistributor
        loader={loading}
        dataLength={allData.length}
        hsnHeader={BalanceRequestHeader as headerProps[]}
      >
        {topupRows}
      </TableBodyWrapperDistributor>
    </>
  );
};

export default BalanceRequestTable;
