"use client";
import InputDate from "@/component/FormField/InputDate";
import Image from "next/image";
import { AiOutlineCloseCircle } from "react-icons/ai";
import loader from "@/img/btnLoader.gif";
import SelectInput from "@/component/FormField/SelectInput";
const options = [
  { value: "success", label: "Success" },
  { value: "failed", label: "Failed" },
];
interface Props {
  retailerDrp: boolean;
  setRetailerDrp: React.Dispatch<React.SetStateAction<boolean>>;
  loading?: boolean;
}
const RetailerFilterDrawer = ({
  retailerDrp,
  setRetailerDrp,
  loading,
}: Props) => {
  return (
    <>
      {retailerDrp && (
        <div className=" overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-textColor/60 transition-opacity duration-700 ">
          <div className="max-w-[300px] w-full bg-white border-s border-lineColor fixed h-full top-0 right-0 bottom-0">
            <div className="bg-lineColor px-4 py-2">
              <div className="flex items-center justify-between">
                <p className="text-textColor text-font15 font-medium">
                  Filter Options
                </p>
                <AiOutlineCloseCircle
                  className="text-redColor size-5 cursor-pointer"
                  onClick={() => setRetailerDrp(false)}
                />
              </div>
            </div>
            <div className="w-full p-3">
              <SelectInput
                option={options}
                label="Transaction Status"
                placeholder="Select Transaction Status"
                InputName="bannerType"
                mandatory={true}
              />
              <InputDate
                label="From Date"
                InputName="date"
                placeholder="From Date"
                mandatory={true}
              />
              <InputDate
                label="To Date"
                InputName="date"
                placeholder="To Date"
                mandatory={true}
              />
              <div className="relative w-full mt-5 justify-center flex gap-x-3">
                <button type="button" className="redBtn">
                  cancel
                </button>
                <button type="submit" className="redBtn">
                  <div className="flex justify-center items-center">
                    {loading ? (
                      <Image
                        unoptimized={true}
                        src={loader}
                        alt="loader"
                        width={0}
                        height={0}
                        className="md:w-[21px] md:h-[21px] w-[18px] h-[18px]"
                      />
                    ) : (
                      "apply"
                    )}
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default RetailerFilterDrawer;
