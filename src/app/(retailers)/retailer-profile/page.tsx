"use client";
import Image from "next/image";
import RetailersBreadcrumb from "../_components/global_components/RetailersBreadcrumb";
import Certificate from "@/img/certificate.png";
import ProfileDetails from "./ProfileDetails";
const Page = () => {
  return (
    <div className="w-full h-full">
      <RetailersBreadcrumb
        firstLink="Retailer /"
        secondLink="Profile Overview /"
        mainLink="Profile View"
        title="Profile Overview"
      />

      <div className="overflow-auto h-[calc(100%-38px)] md:h-[calc(100%-59px)] relative horizontal-scroll">
        <div className="grid grid-cols-12 h-full ">
          <div className="col-span-full  lg:col-span-5 xl:col-span-5 md:h-full md:overflow-auto">
            <div className="h-full overflow-auto horizontal-scroll relative w-full border-t md:border-t-0 md:border-e border-lineColor">
              <div className="w-full">
                <ProfileDetails />
              </div>
            </div>
          </div>
          <div className="col-span-full  lg:col-span-7 xl:col-span-7 md:overflow-hidden">
            <div className="w-full bg-grayColor py-2 px-3 border-b border-lineColor">
              <p className="text-textColor text-font15 font-semibold capitalize">
                Certificate
              </p>
            </div>
            <div className="h-[calc(100%-38px)] overflow-hidden">
              <div className="flex flex-wrap items-center justify-center w-full h-full overflow-auto min-h-full horizontal-scroll p-4">
                <div className="relative">
                  <div className="w-full border border-lineColor shadow-lg mb-4">
                    <Image
                      src={Certificate}
                      width={0}
                      height={0}
                      alt=""
                      className="max-w-[700px] w-full "
                    />
                  </div>
                  <button type="button" className="redBtn !w-auto mx-auto flex">
                    Print Certificate
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
