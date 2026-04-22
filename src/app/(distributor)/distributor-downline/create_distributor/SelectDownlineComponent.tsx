import useDistributorGetSelect from "@/hooks/DistributorHooks/useDistributorGetSelect";
import React from "react";
import { useFormContext } from "react-hook-form";

const SelectDownlineComponent = () => {
  const { setValue, watch } = useFormContext();
  const { partner_category } = watch();

  const { allData: DownlineData } = useDistributorGetSelect({
    URL: "admin_hub/partners/partner-category/",
    refresh: "",
    label: "dh_name",
    value: "dh_id",
    payload: {
      in_retailer: true,
    },
  });

  return (
    <>
      <p className="text-font16 font-semibold mb-2 capitalize">
        select Downline Category
      </p>
      <div className="flex justify-start items-center gap-3 overflow-x-auto horizontal-scroll pb-[2px]">
        {DownlineData.map((downline: { label: string; value: string }) => (
          <div
            className={`px-3  uppercase md:min-w-[150px] min-h-[40px] border  rounded-md shrink-0  flex justify-start items-center gap-2 shadow-md cursor-pointer
                            ${
                              partner_category === downline.value
                                ? "text-redColor border-redColor"
                                : "text-textColor border-grayBorder"
                            }
                       `}
            onClick={() => {
              setValue("partner_category", downline.value);
            }}
            key={downline?.label}
          >
            <div
              className={`w-4 h-4 rounded-full border ${
                partner_category === downline.value
                  ? "border-redColor"
                  : "border-grayBorder"
              }  flex items-center justify-center`}
            >
              {partner_category === downline.value && (
                <div className="w-2 h-2 rounded-full bg-redColor" />
              )}
            </div>
            {downline.label}
            {/* {partner_category === downline.value && (
              <div className="rounded-full p-1">
                <MdDone className="text-white" />
              </div>
            )} */}
          </div>
        ))}
      </div>
    </>
  );
};

export default SelectDownlineComponent;
