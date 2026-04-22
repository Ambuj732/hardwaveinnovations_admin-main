"use client";
import useAdminGetData from "@/hooks/AdminHooks/useAdminGetData";
import Image from "next/image";
import { useState } from "react";
import withAdminContent from "../../_AdminComponent/adminLayout/withAdminContent";
import OrderTable from "./OrderTable";
import Breadcrumb from "@/component/global/Breadcrumb";
import CheckOutModal from "./CheckOutModal";
import OrderDetailsModal from "./OrderDetailsModal";

const EnhancedOrderProductTable = withAdminContent(
  OrderTable,
  "control_panel/device-order/"
);

const OrderProductPage = () => {
  const [checkOutModal, setCheckOutModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState({});
  const [trackingModal, setTrackingModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState({});
  const [cancelModal, setCancelModal] = useState(false);
  const { allData } = useAdminGetData({
    URL: "control_panel/device-product/",
  });
  return (
    <>
      {checkOutModal && (
        <CheckOutModal
          modal={checkOutModal}
          setModal={setCheckOutModal}
          selectedProduct={
            selectedProduct as {
              dp_id: string;
              name: string;
              description: string;
              price: string;
              product_image_url: string;
            }
          }
        />
      )}
      {trackingModal && (
        <OrderDetailsModal
          modal={trackingModal}
          setModal={setTrackingModal}
          selectedOrder={
            selectedOrder as {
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
            }
          }
        />
      )}
      {/*   {cancelModal && (
        <CancelModal
          modal={cancelModal}
          setModal={setCancelModal}
          do_id={(selectedOrder as { do_id: string })?.do_id || ""}
        />
      )} */}
      {/* <AdminMaincontent>
        <AdminPageHeader
          largeTitle="Order Product"
          smallTitle={["device booking", "order product"]}
        ></AdminPageHeader> */}
      <div className="w-full h-full">
        <Breadcrumb
          title="device booking"
          firstLink="order booking"
          mainLink="Booking Request"
        />
        <div className="grid grid-cols-1 md:grid-cols-[400px_1fr] w-full h-full grid-rows-1 divide-x divide-grayBorder">
          <div className="h-[calc(100%-55px)] md:h-[calc(100%-65px)] overflow-y-auto horizontalScroll border-r border-grayBorder hidden lg:block p-4 col-span-1">
            <div className="grid grid-cols-2 gap-2">
              {allData?.map(
                (
                  item: {
                    dp_id: string;
                    name: string;
                    description: string;
                    price: string;
                    product_image_url: string;
                  },
                  index: number
                ) => (
                  <>
                    <div
                      key={index}
                      className="border border-grayBorder p-2 space-y-1"
                    >
                      <div className=" flex justify-center items-center border border-grayBorder">
                        <Image
                          src={item.product_image_url}
                          alt=""
                          width={3000}
                          height={200}
                          className="w-[150px] h-[150px] object-cover"
                          unoptimized
                        />
                      </div>
                      <p className="text-font16 font-semibold capitalize">
                        {item.name}
                      </p>
                      <p
                        className="text-font12 font-medium "
                        dangerouslySetInnerHTML={{
                          __html:
                            item.description.length > 50
                              ? item.description.slice(0, 50) + "..."
                              : item.description,
                        }}
                      />
                      <div className="flex justify-between items-center">
                        <p className="text-font14 font-medium text-redColor">
                          ₹{item.price}
                        </p>
                        <button
                          onClick={() => {
                            setSelectedProduct(item);
                            setCheckOutModal(true);
                          }}
                          className="btn-red !min-h-1 text-font12"
                        >
                          book
                        </button>
                      </div>
                    </div>
                  </>
                )
              )}
            </div>
          </div>
          <div
            className={`shadow-md bg-white !mt-0 lg:row-span-4 w-full h-full overflow-x-hidden `}
          >
            <EnhancedOrderProductTable
              setSelectedOrder={setSelectedOrder}
              setTrackingModal={setTrackingModal}
              setCancelModal={setCancelModal}
            />
          </div>
        </div>
      </div>
      {/* </AdminMaincontent> */}
    </>
  );
};

export default OrderProductPage;
