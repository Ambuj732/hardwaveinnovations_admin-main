"use client";
import InputTable from "@/component/FormField/InputTable";
import SelectInput from "@/component/FormField/SelectInput";
import RetailersBreadcrumb from "../_components/global_components/RetailersBreadcrumb";
import AepsTable from "./AepsTable";
import DeviceSection from "./DeviceSection";
import RatailerAepsTabs from "./RatailerAepsTabs";
const options = [
  { value: "chocolate", label: "Chocolate" },
  { value: "strawberry", label: "Strawberry" },
  { value: "vanilla", label: "Vanilla" },
];
const Page = () => {
  return (
    <div className="w-full h-full">
      <RetailersBreadcrumb
        firstLink="Retailer /"
        mainLink="Aadhaar Enabled Payment System (AEPS)"
        title="Aadhaar Enabled Payment System (AEPS)"
      />
      <div className="overflow-auto h-[calc(100%-38px)] md:h-[calc(100%-59px)] relative horizontal-scroll">
        <div className="grid grid-cols-12 h-full ">
          <div className="col-span-full md:col-span-5 lg:col-span-4 xl:col-span-4 2xl:col-span-3 md:h-full md:overflow-auto">
            <form className="h-full overflow-auto horizontal-scroll relative w-full border-t md:border-t-0 md:border-e border-lineColor ">
              <RatailerAepsTabs />
              <div className="w-full p-3">
                <InputTable
                  type="number"
                  label="contact number"
                  placeholder="enter contact number"
                  mandatory={true}
                />
                <InputTable
                  type="text"
                  label="aadhaar card"
                  placeholder="enter aadhaar card"
                  mandatory={true}
                />
                <SelectInput
                  option={options}
                  label="select Bank"
                  placeholder="Select select Bank"
                  InputName="bannerType"
                  mandatory={true}
                />
                <div className="w-full mb-4">
                  <DeviceSection />
                </div>
                <div className="w-full">
                  <button type="button" className="redBtn !w-auto !px-6">
                    RESET
                  </button>
                </div>
              </div>
            </form>
          </div>
          <div className="col-span-full md:col-span-7 lg:col-span-8 xl:col-span-8 2xl:col-span-9 md:h-full md:overflow-auto">
            <AepsTable />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
