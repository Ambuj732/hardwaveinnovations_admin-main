"use client";
import CreditCard from "@/img/CreditCard.png";
import fasTag from "@/img/fasTag.png";
import mobile from "@/img/mobile.png";
import RetailersBreadcrumb from "../_components/global_components/RetailersBreadcrumb";
import BbpsSearchBox from "./BbpsSearchBox";
import ListOfService from "./ListOfService";
import RetailerBBPSTable from "./RetailerBBPSTable";

const Page = () => {
  const services = [
    { serviceName: "Fastag", servicesImg: fasTag },
    { serviceName: "Mobile Postpaid", servicesImg: mobile },
    { serviceName: "Credit Card", servicesImg: CreditCard },
  ];
  return (
    <div className="w-full h-full">
      <RetailersBreadcrumb
        firstLink="Retailer / "
        mainLink="Bharat Connect"
        title="Bill Payment System (Bharat Connect)"
        BharatLogo={true}
      />
      <div className="overflow-auto h-[calc(100%-38px)] md:h-[calc(100%-59px)] relative horizontal-scroll">
        <div className="grid grid-cols-12 h-full ">
          <div className="col-span-full md:col-span-5 lg:col-span-4 xl:col-span-3 md:h-full md:overflow-auto">
            <div className="h-full overflow-auto horizontal-scroll relative w-full border-t md:border-t-0 md:border-e border-lineColor p-3">
              <BbpsSearchBox />
              <div className="w-full mt-3">
                <div className="grid grid-cols-3 gap-x-1.5">
                  {services.map((item, index) => (
                    <ListOfService
                      key={index}
                      serviceName={item.serviceName}
                      servicesImg={item.servicesImg}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-full md:col-span-7 lg:col-span-8 xl:col-span-9 md:h-full md:overflow-auto">
            <RetailerBBPSTable />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
