"use client";
import InputTable from "@/component/FormField/InputTable";
import RetailersBreadcrumb from "../_components/global_components/RetailersBreadcrumb";
import LicTable from "./LicTable";
const Page = () => {
  return (
    <>
      <div className="w-full h-full">
        <RetailersBreadcrumb firstLink="Retailer/" mainLink="Lic" title="LIC" />
        <div className="overflow-auto h-[calc(100%-38px)] md:h-[calc(100%-59px)] relative horizontal-scroll">
          <div className="grid grid-cols-12 h-full ">
            <div className="col-span-full md:col-span-5 lg:col-span-4 xl:col-span-3 md:h-full md:overflow-auto">
              <div className="h-full overflow-auto horizontal-scroll relative w-full border-t md:border-t-0 md:border-e border-lineColor p-3">
                <form className="w-full">
                  <InputTable
                    type="number"
                    label="Mobile Number"
                    placeholder="enter Mobile Number"
                    InputName="mobile_number"
                    mandatory={true}
                  />
                  <InputTable
                    type="number"
                    label="policy holder number"
                    placeholder="enter policy holder number"
                    InputName="mobile_number"
                    mandatory={true}
                  />
                  <InputTable
                    type="number"
                    label="amount"
                    placeholder="enter amount"
                    InputName="mobile_number"
                    mandatory={true}
                  />
                  <button type="submit" className="redBtn">
                    submit
                  </button>
                </form>
              </div>
            </div>
            <div className="col-span-full md:col-span-7 lg:col-span-8 xl:col-span-9 md:h-full md:overflow-auto">
              <LicTable />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Page;
