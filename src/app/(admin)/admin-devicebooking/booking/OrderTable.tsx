import React, { useMemo } from "react";
import TableAdminRows from "../../_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "../../_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";
import { Status } from "@/component/global/Status";
import ActionDropDown from "@/component/global/ActionDropDown";

interface RowsProps {
  do_id: string;
  created_at: string;
  customer_name: string;
  customer_contact: string;
  booking_id: string;
  total_quantity: string;
  unit_price: string;
  total_price: string;
  order_status: string;
  product_id: string;
}

interface OrderTableProps {
  allData: RowsProps[];
  loading: boolean;
  setItemValues: React.Dispatch<
    React.SetStateAction<{
      product_id: string;
      do_id: string;
      quantity: string;
    }>
  >;
  setApproveModal: React.Dispatch<React.SetStateAction<boolean>>;
  setRejectModal: React.Dispatch<React.SetStateAction<boolean>>;
}

const bookingRequestHeader = [
  { label: "id" },
  { label: "date" },
  { label: "user details" },
  { label: "booking id" },
  { label: "total quantity" },
  { label: "unit price" },
  { label: "total price" },
  { label: "Status" },
  //   { label: "track id" },
  { label: "action", width: "w-[50px]" },
];

const OrderTable = ({
  allData,
  loading,
  setItemValues,
  setApproveModal,
  setRejectModal,
}: OrderTableProps) => {
  const serialRows = useMemo(() => {
    return allData.map((data, index) => {
      const rowValues = [
        data?.do_id,
        data?.created_at,
        <React.Fragment key={data?.created_at}>
          <p>{data?.customer_name}</p>
          <p>{data?.customer_contact}</p>
        </React.Fragment>,
        data?.booking_id,
        data?.total_quantity,
        data?.unit_price,
        data?.total_price,
        <Status key={data?.created_at} status={data?.order_status} />,
        <div
          key={data?.booking_id}
          className="flex items-center justify-center"
        >
          <ActionDropDown
            key={data?.booking_id}
            Approve={true}
            Reject={true}
            handleApprove={() => {
              setItemValues({
                product_id: data?.product_id,
                do_id: data?.do_id,
                quantity: data?.total_quantity,
              });
              setRejectModal(true);
            }}
            handleReject={() => {
              setItemValues({
                product_id: data?.product_id,
                do_id: data?.do_id,
                quantity: data?.total_quantity,
              });
              setApproveModal(true);
            }}
            //     disabled={
            //     data?.order_status !== "PENDING" &&
            //     data?.order_status !== "PARTIALLY APPROVED"
            //   }
          />
        </div>,
      ];
      return (
        <tr
          key={index}
          className="border-collapse hover:bg-grayColor/80 border-b border-lineColor"
        >
          {rowValues.map((item: string | React.ReactNode, index: number) => (
            <TableAdminRows
              key={index}
              cell={item}
              thIndex={index}
              totalHeaders={bookingRequestHeader.length}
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
        hsnHeader={bookingRequestHeader as headerAdminProps[]}
      >
        {serialRows}
      </TableBodyWrapperAdmin>
    </>
  );
};

export default OrderTable;
