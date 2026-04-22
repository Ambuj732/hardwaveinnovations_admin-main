"use client";
import { handleSettleCashModal } from "@/apis/distributorApis/TopUpApis";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DistributorContext } from "@/context/DistributorContext";
import { ToFixedTwo } from "@/lib/utils";
import React, { useMemo } from "react";
import toast from "react-hot-toast";
import { FaGripLines } from "react-icons/fa6";
import StatusComponent from "../_DistComponents/distributorlayouts/distributortable/StatusComponent";
import TableRows from "../_DistComponents/distributorlayouts/distributortable/TableRows";
import TableBodyWrapperDistributor, {
  headerProps,
} from "../_DistComponents/distributorlayouts/distributortable/TableBodyWrapperDistributor";

interface topupRowProps {
  custom_index: number;
  tt_trn_dt: string;
  user_name: string;
  user_unique_id: string;
  current_balance: string;
  wl_label: string;
  tt_amount: string;
  is_settle_with_cash: boolean;
  tt_trn_status: string;
  tt_id: string;
}

interface topupTableProps {
  allData: topupRowProps[];
  loading: boolean;
}

const topupHeader = [
  { label: "sr.no", width: "w-[50px]" },
  { label: "Date" },
  { label: "user" },
  { label: "label" },
  { label: "Transaction amount" },
  { label: "settle cash" },
  { label: "Status" },
  { label: "Action", width: "w-[50px]" },
];

const TopUpTable = ({ allData, loading }: topupTableProps) => {
  const { setDistributorWalletChange } = DistributorContext();

  const handleSettleCash = async (data: topupRowProps) => {
    const formData = new FormData();
    formData.append("tt_id", data?.tt_id);
    formData.append("tt_status", "SETTLE_WITH_CASH");

    const response = await handleSettleCashModal(formData);

    if (response?.status === "success") {
      toast.success(response.message);
      setDistributorWalletChange(String(new Date()));
    } else {
      toast.error(response?.message);
    }
  };

  const handleReverse = async (data: topupRowProps) => {
    const formData = new FormData();
    formData.append("tt_id", data?.tt_id);
    formData.append("tt_status", "REVERSED");

    const response = await handleSettleCashModal(formData);

    if (response?.status === "success") {
      toast.success(response.message);
      setDistributorWalletChange(String(new Date()));
    } else {
      toast.error(response?.message);
    }
  };

  const handleCancel = async (data: topupRowProps) => {
    const formData = new FormData();
    formData.append("tt_id", data?.tt_id);
    formData.append("tt_status", "CANCELLED");

    const response = await handleSettleCashModal(formData);

    if (response?.status === "success") {
      toast.success(response.message);
      setDistributorWalletChange(String(new Date()));
    } else {
      toast.error(response?.message);
    }
  };

  const topupRows = useMemo(() => {
    return allData.map((data: topupRowProps) => {
      const rowValues = [
        data?.custom_index,
        data?.tt_trn_dt,
        <>
          <p>{data?.user_name}</p>
          <p>{data?.user_unique_id + " " + `(${data?.current_balance})`}</p>
        </>,
        data?.wl_label,
        "₹" + ToFixedTwo(data?.tt_amount),
        data?.is_settle_with_cash ? "Yes" : "No",
        <StatusComponent
          key={data?.custom_index}
          status={data?.tt_trn_status}
        />,
        <div
          className="flex justify-center items-center "
          key={data?.custom_index}
        >
          <DropdownMenu>
            <DropdownMenuTrigger
              disabled={data?.tt_trn_status !== "GIVEN"}
              className=" focus:outline-none"
            >
              <div className="rounded-full  flex justify-center items-center cursor-pointer">
                <FaGripLines
                  className={`font-semibold  text-fontSize20 ${
                    data?.tt_trn_status !== "GIVEN"
                      ? "text-gray-400 cursor-not-allowed"
                      : "text-redColor cursor-pointer"
                  }`}
                />
              </div>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              className="border-grayBorder !w-[100px]"
            >
              <DropdownMenuItem
                onClick={() => {
                  handleSettleCash(data);
                }}
                className="capitalize"
              >
                settle cash
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  handleReverse(data);
                }}
                className="capitalize"
              >
                reverse
              </DropdownMenuItem>{" "}
              <DropdownMenuItem
                onClick={() => {
                  handleCancel(data);
                }}
                className="capitalize"
              >
                cancel
              </DropdownMenuItem>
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
              totalHeaders={topupHeader.length}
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
        hsnHeader={topupHeader as headerProps[]}
      >
        {topupRows}
      </TableBodyWrapperDistributor>
    </>
  );
};

export default TopUpTable;
