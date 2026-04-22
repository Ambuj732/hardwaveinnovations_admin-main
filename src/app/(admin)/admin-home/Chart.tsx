"use client";
import Image from "next/image";
import React from "react";
import chart from "@/img/chart.svg";
import dynamic from "next/dynamic";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

interface TodayDownlineStats {
  today_super_distributor: number;
  today_master_distributor: number;
  today_retailer: number;
  today_distributor: number;
  today_total: number;
}

const CustomPieChart = ({
  today_downline,
}: {
  today_downline: TodayDownlineStats;
}) => {
  const chartData = [
    {
      title: "Super Distributor",
      value: today_downline?.today_super_distributor || 0,
      color: "#FCA504",
    },
    {
      title: "Distributor",
      value: today_downline?.today_distributor || 0,
      color: "#ff3b30",
    },
    {
      title: "Master Distributor",
      value: today_downline?.today_master_distributor || 0,
      color: "#AF52DE",
    },
    {
      title: "Retailer",
      value: today_downline?.today_retailer || 0,
      color: "#1A6EB2",
    },
  ];

  const series = chartData.map((item) => item.value);

  const noData = series.every((value) => value === 0);

  const chartOptions: ApexCharts.ApexOptions = {
    chart: {
      type: "pie",
      toolbar: {
        show: false,
      },
    },
    labels: chartData.map((item) => item.title),
    colors: chartData.map((item) => item.color),
    dataLabels: {
      enabled: true,
      formatter: (val, opts) => {
        const label = opts.w.globals.seriesTotals[opts.seriesIndex];
        return label;
      },
      style: {
        fontSize: "10px",
        fontFamily: "sans-serif",
        fontWeight: "bold",
      },
    },
    legend: {
      position: "bottom",
    },
    tooltip: {
      y: {
        formatter: (val) => `${val} users`,
      },
    },
  };

  const NodataSeries = [1];

  const NodataOptions: ApexCharts.ApexOptions = {
    chart: {
      type: "pie",
      toolbar: {
        show: false,
      },
    },
    labels: ["No Data"],
    colors: ["#87CEFA"],
    dataLabels: {
      enabled: true,
      formatter: () => {
        return "No Data";
      },
      style: {
        fontSize: "10px",
        fontFamily: "sans-serif",
        fontWeight: "bold",
      },
    },
    legend: {
      position: "bottom",
    },
    tooltip: {
      y: {
        formatter: () => `No Data `,
      },
    },
  };

  return (
    <div className="border border-lineColor mb-3 w-full shadow-lg">
      <div className="w-full border-b border-lineColor py-2 px-3">
        {noData ? (
          <>
            <h5 className=" text-textColor text-font16 font-semibold capitalize">
              New Registration
            </h5>{" "}
            <div className="w-full px-2 py-2 flex justify-center">
              <Chart
                options={NodataOptions}
                series={NodataSeries}
                type="pie"
                height={250}
              />
            </div>
          </>
        ) : (
          <>
            <h5 className=" text-textColor text-font16 font-semibold capitalize">
              New Registration
            </h5>
            <div className="w-full px-2 py-2 flex justify-center">
              <Chart
                options={chartOptions}
                series={series}
                type="pie"
                height={250}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CustomPieChart;
