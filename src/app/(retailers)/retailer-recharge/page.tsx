"use client";
import whiteMobile from "@/img/whiteMobile.png";
import whiteTv from "@/img/whiteTv.png";
import RetailersBreadcrumb from "../_components/global_components/RetailersBreadcrumb";
import InputTable from "@/component/FormField/InputTable";
import SelectInput from "@/component/FormField/SelectInput";
import ListOfService from "./ListOfService";
import RechargeTable from "./RechargeTable";
import { useState } from "react";
import AmountSubmitModel from "./AmountSubmitModel";
const options = [
  { value: "chocolate", label: "Chocolate" },
  { value: "strawberry", label: "Strawberry" },
  { value: "vanilla", label: "Vanilla" },
];

const Page = () => {
  const services = [
    { serviceName: "PREPAID", servicesImg: whiteMobile },
    { serviceName: "POSTPAID", servicesImg: whiteMobile },
    { serviceName: "DTH", servicesImg: whiteTv },
  ];
  const [amtModal, setAmtModal] = useState(false);
  return (
    <>
      <AmountSubmitModel
        setRechargeAmtModal={setAmtModal}
        rechargeAmtModal={amtModal}
      />
      <div className="w-full h-full">
        <RetailersBreadcrumb
          firstLink="Retailer /"
          mainLink="Recharges"
          title="recharge"
        />
        <div className="overflow-auto h-[calc(100%-38px)] md:h-[calc(100%-59px)] relative horizontal-scroll">
          <div className="grid grid-cols-12 h-full ">
            <div className="col-span-full md:col-span-5 lg:col-span-4 xl:col-span-3 md:h-full md:overflow-auto">
              <div className="h-full overflow-auto horizontal-scroll relative w-full border-t md:border-t-0 md:border-e border-lineColor p-3">
                <form className="w-full">
                  <p className="text-textColor text-font14 font-semibold mb-2 capitalize">
                    Select Recharge Type
                  </p>
                  <div className="grid grid-cols-3 gap-x-1.5">
                    {services.map((item, index) => (
                      <ListOfService
                        key={index}
                        serviceName={item.serviceName}
                        servicesImg={item.servicesImg}
                      />
                    ))}
                  </div>
                  <div className="w-full mt-3">
                    <InputTable
                      type="number"
                      label="Mobile Number"
                      placeholder="enter Mobile Number"
                      InputName="mobile_number"
                      mandatory={true}
                    />
                    <div className="flex items-center justify-between w-full mb-3">
                      <p className="text-textColor text-font15 font-normal capitalize">
                        mobile number :
                        <span className="font-medium ms-1">8600226184</span>
                      </p>
                      <button
                        type="button"
                        className="bg-redColor px-3 py-1 rounded-[3px] text-white text-font13 uppercase cursor-pointer"
                      >
                        edit
                      </button>
                    </div>
                    <SelectInput
                      option={options}
                      label="Select SIM"
                      placeholder="Select SIM"
                      InputName="bannerType"
                      mandatory={true}
                    />
                    <button
                      type="button"
                      className="redBtn !w-auto !px-5"
                      onClick={() => setAmtModal(!amtModal)}
                    >
                      proceed
                    </button>
                  </div>
                </form>
              </div>
            </div>
            <div className="col-span-full md:col-span-7 lg:col-span-8 xl:col-span-9 md:h-full md:overflow-auto">
              <RechargeTable />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Page;
