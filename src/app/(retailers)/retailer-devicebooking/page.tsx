"use client";
import { useState } from "react";
import RetailersBreadcrumb from "../_components/global_components/RetailersBreadcrumb";
import OrderDetails from "./OrderDetails";
import OrderRetailerTable from "./OrderRetailerTable";
import CheckOutRetailerModal from "./CheckOutRetailerModal";

const Page = () => {
  const [chkModal, setChkModal] = useState(false);
  return (
    <>
      <CheckOutRetailerModal
        setCheckOutModal={setChkModal}
        checkOutModal={chkModal}
      />
      <div className="w-full h-full">
        <RetailersBreadcrumb
          firstLink="Retailer/"
          mainLink="Order Product"
          title="Order Product"
        />
        <div className="overflow-auto h-[calc(100%-38px)] md:h-[calc(100%-59px)] relative horizontal-scroll">
          <div className="grid grid-cols-12 h-full ">
            <div className="col-span-full md:col-span-5 lg:col-span-4 xl:col-span-3 md:h-full md:overflow-auto">
              <div className="h-full overflow-auto horizontal-scroll relative w-full border-t md:border-t-0 md:border-e border-lineColor p-3">
                <div className="w-full">
                  <div className="grid grid-cols-2 gap-x-3">
                    <OrderDetails OnBook={() => setChkModal(!chkModal)} />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-span-full md:col-span-7 lg:col-span-8 xl:col-span-9 md:h-full md:overflow-auto">
              <OrderRetailerTable />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Page;
