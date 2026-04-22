"use client";
import PieCharts from "@/components/charts/PieChart";
import React from "react";

export interface CategoriesProps {
  service_usage: Record<string, string | number>;
  service_usage_percent: string | number;
}

const Categories = ({ dashboardData }: { dashboardData: CategoriesProps }) => {
  const colorArray = ["#e55642", "#43916f", "#FBBD56", "#c4edd7", "#ef9a9a"];

  const getDashboardDataPercent = () => {
    return (
      Number(
        Object.values(dashboardData?.service_usage || {}).reduce(
          (acc: number, value) => acc + Number(value),
          0
        )
      ).toFixed(2) + " %"
    );
  };

  return (
    <>
      <div className="border border-grayBorder h-full shadow-lg drop-shadow-lg overflow-auto p-2 sm:p-4">
        <div className="px-2 sm:px-4 py-2">
          <h2 className="text-base sm:text-lg font-semibold mb-4">
            Categories
          </h2>

          <div className="-mt-10" key={dashboardData?.service_usage_percent}>
            <PieCharts
              startAngle={-90}
              endAngle={90}
              graphColors={colorArray}
              graphLabels={
                dashboardData?.service_usage
                  ? Object?.keys(dashboardData?.service_usage) ?? []
                  : []
              }
              graphTitle={{
                align: "center",
                text: getDashboardDataPercent(),
                offsetY: 140,
                margin: 5,
                style: {
                  fontSize: "22px",
                  fontWeight: "bold",
                },
              }}
              graphSubTitle={{
                align: "center",
                text: "",
                offsetY: 170,
                style: {
                  fontSize: "15px",
                },
              }}
              chartSeries={
                dashboardData?.service_usage &&
                Object?.keys(dashboardData?.service_usage)?.length > 0
                  ? Object?.keys(dashboardData?.service_usage)?.map(
                      (el: string) => {
                        return Number(dashboardData?.service_usage[el]) ?? [];
                      }
                    )
                  : []
              }
              chartHeight="250"
              chartWidth="100%"
            />
          </div>

          <div className="flex flex-col gap-2">
            {dashboardData?.service_usage &&
            Object.keys(dashboardData.service_usage).length > 0
              ? Object.entries(dashboardData.service_usage).map(
                  ([serviceName, usage]: [string, string | number], index) => {
                    return (
                      <div
                        className="w-full flex justify-between items-center"
                        key={index}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            style={{
                              backgroundColor: colorArray[index],
                            }}
                            className={`w-[10px] h-[10px] rounded-full`}
                          ></div>
                          <p className="text-[14px] font-medium">
                            {serviceName}
                          </p>
                        </div>
                        <p className="text-[14px] font-semibold">
                          {usage}&nbsp;%
                        </p>
                      </div>
                    );
                  }
                )
              : null}
          </div>
        </div>
      </div>
    </>
  );
};

export default Categories;
