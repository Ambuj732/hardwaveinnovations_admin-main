import WithoutHeaderModalWrapper from "@/components/modal/WithoutHeaderModalWrapper";
import React from "react";
import Image from "next/image";
import moment from "moment";
import AdminStatusComponent from "../../_AdminComponent/adminLayout/table/AdminStatusComponent";

const OrderDetailsModal = ({
  modal,
  setModal,
  selectedOrder,
}: {
  modal: boolean;
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
  selectedOrder: {
    created_at: string;
    booking_id: string;
    product_image: string;
    product_name: string;
    product_description: string;
    unit_price: string;
    total_quantity: number;
    order_status: string;
    total_price: string;
    courier_name: string;
    courier_contact: string;
    delivery_date: string;
    trecking_id: string;
  };
}) => {
  return (
    <WithoutHeaderModalWrapper
      model={modal}
      className={`${
        selectedOrder?.order_status === "PARTIALLY APPROVED"
          ? "max-w-[430px]"
          : ""
      }`}
    >
      <div className="p-4 space-y-2 ">
        <div className="flex items-center justify-between">
          <p className="text-font20 font-semibold uppercase">Order Details</p>
          <AdminStatusComponent status={selectedOrder?.order_status} />
        </div>
        <div className="flex items-center text-font10 font-normal divide-x divide-grayBorder">
          <div className="flex pr-2 gap-1">
            <p className="text-textColor">Order date: </p>
            <p className="text-textColor">
              {moment(selectedOrder?.created_at).format("DD-MM-YYYY")}
            </p>
          </div>
          <div className="flex pl-2 gap-1">
            <p className="text-textColor">Order id: </p>
            <p className="text-textColor">{selectedOrder?.booking_id}</p>
          </div>
        </div>

        <div className="border border-grayBorder flex justify-between items-center gap-2 p-2 ">
          <div className="flex gap-2 items-center">
            <div className="w-[55px] h-[55px] border border-grayBorder">
              <Image
                src={selectedOrder?.product_image}
                alt=""
                width={3000}
                height={200}
                className="w-[50px] h-[50px] object-cover"
                unoptimized
              />
            </div>
            <div>
              <p className="text-font16 font-semibold capitalize">
                {selectedOrder?.product_name}
              </p>
              <p
                className="text-font12 font-medium "
                dangerouslySetInnerHTML={{
                  __html:
                    selectedOrder?.product_description &&
                    selectedOrder?.product_description.length > 50
                      ? selectedOrder?.product_description.slice(0, 50) + "..."
                      : selectedOrder?.product_description,
                }}
              />
            </div>
          </div>
          <div>
            <p className="text-font16 font-semibold text-darkBlue">
              ₹{selectedOrder?.total_price}
            </p>
            <p className="text-font14 font-medium text-textColor">
              Quantity: {selectedOrder?.total_quantity}
            </p>
          </div>
        </div>
        {(selectedOrder?.order_status === "APPROVED" ||
          selectedOrder?.order_status === "PARTIALLY APPROVED") && (
          <>
            <div>
              <p className="text-font12 font-normal text-textColor">
                Seller Info
              </p>
              <p className="text-font16 font-medium text-textColor">
                {selectedOrder?.courier_name}
              </p>
              {selectedOrder?.delivery_date && (
                <p className="text-font12 font-medium text-redColor">
                  <span>Estimated delivery: </span>
                  {moment(selectedOrder?.delivery_date).format("DD-MM-YYYY")}
                </p>
              )}
            </div>

            <div>
              <p className="text-font16 font-semibold text-textColor">
                Track Order Details
              </p>
              <p className="text-font12 font-medium text-textColor">
                <span className="uppercase"> tracking id:</span>{" "}
                {selectedOrder?.trecking_id}
              </p>
            </div>
          </>
        )}

        <button
          onClick={() => setModal(false)}
          type="button"
          className="btn-red"
        >
          Close
        </button>
      </div>
    </WithoutHeaderModalWrapper>
  );
};

export default OrderDetailsModal;
