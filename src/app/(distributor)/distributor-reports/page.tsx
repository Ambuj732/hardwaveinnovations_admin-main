"use client";
import React, { useState } from "react";
import withDistributorContent from "../_DistComponents/distributorlayouts/withDistributorContent";
import DistributorEarningTable from "./DistributorEarningTable";
import DistributorChargesTable from "./DistributorChargesTable";
import DistributorBusinessTable from "./DistributorBusinessTable";
import useDistributorGetData from "@/hooks/DistributorHooks/useDistributorGetData";
import DistributorMaincontent from "../_DistComponents/distributorlayouts/MainPage.tsx/DistributorMaincontent";
import DistributorPageHeader from "../_DistComponents/distributorlayouts/MainPage.tsx/DistributorPageHeader";
import { ReportsServiceImagesArr } from "@/lib/static/ReportsServiceImages";

const ReportsPage = () => {
  const [spId, setSpId] = useState<number | null>(null);
  const [reportTable, setReportTable] = useState("earning");

  const ReportsUrl = (() => {
    switch (reportTable) {
      case "earning":
        return "admin_hub/earning/earn/";
      case "charge":
        return "admin_hub/user/report/charge/";
      case "business":
        return "admin_hub/transactions/transaction/";
      default:
        return "admin_hub/earning/earn/";
    }
  })();

  const ReportTable = (() => {
    switch (reportTable) {
      case "earning":
        return DistributorEarningTable;
      case "charge":
        return DistributorChargesTable;
      case "business":
        return DistributorBusinessTable;
      default:
        return DistributorEarningTable;
    }
  })();

  const EnhancedReportTable = withDistributorContent(
    ReportTable,
    ReportsUrl,
    "",
    `${
      reportTable !== "business"
        ? "h-[calc(100%-153px)]"
        : "md:!h-[calc(100%-230px)] !h-[calc(100%-245px)]"
    }`,
    { sp_id: spId?.toString() || "0" }
  );

  const { allData: serviceProviderdata, loading } = useDistributorGetData({
    URL: "admin_hub/transaction/services/",
    payload: {
      sp_id: spId?.toString() || "0",
      page_size: 1000,
    },
    refresh: reportTable,
  });

  return (
    <>
      <DistributorMaincontent>
        <DistributorPageHeader
          largeTitle="Reports"
          smallTitle={["Reports", reportTable]}
        />
        <div className="flex flex-col lg:grid lg:grid-cols-[200px_1fr] w-full h-full lg:grid-rows-1 divide-x divide-border">
          <div className="h-auto lg:h-[calc(100%-50px)] horizontal-scroll border-r border-grayBorder">
            <div className="flex lg:flex-col text-start whitespace-nowrap">
              <button
                onClick={() => {
                  setReportTable("earning");
                  setSpId(null);
                }}
                className={`btn-red !rounded-none justify-start text-font14 ${
                  reportTable === "earning"
                    ? "btn-red"
                    : "!bg-white !text-textColor lg:border-b border-grayBorder"
                }`}
              >
                Earning
              </button>
              <button
                onClick={() => {
                  setReportTable("charges");
                  setSpId(null);
                }}
                className={`btn-red  !rounded-none justify-start text-font14 ${
                  reportTable === "charges"
                    ? ""
                    : "!bg-white !text-textColor lg:border-b border-grayBorder"
                }`}
              >
                Charges Reports
              </button>
              <button
                onClick={() => {
                  setReportTable("business");
                  setSpId(0);
                }}
                className={`btn-red !rounded-none justify-start text-font14 ${
                  reportTable === "business"
                    ? ""
                    : "!bg-white !text-textColor lg:border-b border-grayBorder"
                }`}
              >
                Business Reports
              </button>
            </div>
          </div>
          <div className="h-full w-full overflow-hidden">
            {reportTable === "business" && (
              <div className="flex justify-start items-center gap-2 w-full overflow-x-auto horizontal-scroll my-1 p-1 whitespace-nowrap">
                {!loading ? (
                  <>
                    <div
                      className={`${
                        spId === 0
                          ? "bg-redColor/20 text-redColor cursor-not-allowed"
                          : "hover:bg-redColor/20 cursor-pointer hover:text-redColor"
                      }  w-fit border border-redColor shadow-lg  py-[2px] px-2 text-font15 font-medium whitespace-nowrap`}
                      onClick={() => setSpId(0)}
                    >
                      <div className={`flex justify-center items-center`}>
                        {ReportsServiceImagesArr(String(0))}
                      </div>
                      <div className="capitalize">all service</div>
                    </div>
                    {serviceProviderdata?.map(
                      (item: { sp_id: number; provider_label: string }) => (
                        <div
                          key={item.sp_id}
                          className={`${
                            spId === item.sp_id
                              ? "bg-redColor/20 text-redColor cursor-not-allowed"
                              : "hover:bg-redColor/20 cursor-pointer hover:text-redColor min-w-[120px]"
                          }  w-fit border border-redColor shadow-lg  py-[2px] px-2 text-font15 font-medium whitespace-nowrap`}
                          onClick={() => setSpId(item.sp_id)}
                        >
                          <div className=" flex justify-center items-center">
                            {ReportsServiceImagesArr(String(item.sp_id))}
                          </div>
                          <div
                            className={`${
                              spId !== item.sp_id && "truncate"
                            } text-center`}
                          >
                            {item.provider_label}
                          </div>
                        </div>
                      )
                    )}
                  </>
                ) : (
                  "loading..."
                )}
              </div>
            )}
            <EnhancedReportTable />
          </div>
        </div>
      </DistributorMaincontent>
    </>
  );
};

export default ReportsPage;
