import React, { useMemo } from "react";
import AdminStatusComponent from "../../_AdminComponent/adminLayout/table/AdminStatusComponent";
import TableAdminRows from "../../_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "../../_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";
import ActionDropDown from "@/components/dropDowns/ActionDropDown";

interface OrderData {
  do_id: number;
  customer_name: string;
  customer_contact: string;
  unit_price: string;
  total_price: string;
  total_quantity: number;
  serial_number: string | null;
  booking_id: string;
  trecking_id: string | null;
  courier_name: string | null;
  order_status: string;
  delivery_date: string | null;
  remarks: string | null;
  created_at: string;
  product: number;
}

interface Props {
  allData: OrderData[];
  loading: boolean;
  setSelectedOrder: React.Dispatch<React.SetStateAction<OrderData>>;
  setTrackingModal: React.Dispatch<React.SetStateAction<boolean>>;
  setCancelModal: React.Dispatch<React.SetStateAction<boolean>>;
}
const OrderHeader = [
  { label: "sr.no", width: "w-[50px]" },
  { label: "date" },
  { label: "user details" },
  { label: "booking id" },
  { label: "total quantity" },
  { label: "unit price" },
  { label: "total price" },
  { label: "Status" },
  { label: "track id" },
  { label: "action", width: "w-[50px]" },
];

const OrderTable = ({
  allData,
  loading,
  setSelectedOrder,
  setTrackingModal,
  setCancelModal,
}: Props) => {
  const OrderRows = useMemo(() => {
    return allData.map((data) => {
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
        <AdminStatusComponent
          key={data?.created_at}
          status={data?.order_status}
        />,
        <div
          key={data?.created_at}
          className="btn-red !min-h-1"
          onClick={() => {
            setSelectedOrder(data);
            setTrackingModal(true);
          }}
        >
          track id
        </div>,
        <ActionDropDown
          key={data?.created_at}
          index={data?.do_id}
          dataSize={allData.length}
          handelUpdateClick={
            data?.order_status === "PENDING"
              ? () => {
                  setCancelModal(true);
                  setSelectedOrder(data);
                }
              : undefined
          }
          handelUpdateValue="cancel"
          disabled={data?.order_status !== "PENDING"}
        />,
      ];
      return (
        <tr
          key={data?.created_at}
          className="!border-b border-grayBorder whitespace-nowrap  hover:bg-tableHover"
        >
          {rowValues.map((item: string | React.ReactNode, index: number) => (
            <TableAdminRows
              key={index}
              cell={item}
              thIndex={index}
              totalHeaders={OrderHeader.length}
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
        hsnHeader={OrderHeader as headerAdminProps[]}
      >
        {OrderRows}
      </TableBodyWrapperAdmin>
    </>
  );
};

export default OrderTable;
