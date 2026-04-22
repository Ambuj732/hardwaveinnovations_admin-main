"use client";

import React from "react";
import dynamic from "next/dynamic";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const SalesChart = () => {
  const chartOptions: ApexCharts.ApexOptions = {
    chart: {
      height: 350,
      type: "line",
      toolbar: {
        show: false,
      },
    },

    title: {
      text: undefined,
    },

    dataLabels: {
      enabled: true,
      enabledOnSeries: [1],
    },
    stroke: {
      width: [0, 4],
    },
    labels: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    xaxis: {
      type: "category",
    },
    yaxis: [
      {
        title: {
          text: "Units Sold",
        },
        min: 0,
        max: 100,
        labels: {
          formatter: (val) => {
            const allowedTicks = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
            return allowedTicks.includes(val) ? val?.toString() : "";
          },
        },
      },
    ],
    // yaxis: [
    //   {
    //     title: {
    //       text: "Units Sold",
    //     },
    //     labels: {
    //       formatter: (value) => {
    //         const customMap: { [key: number]: string } = {
    //           20: "Very Low",
    //           40: "Low",
    //           60: "Medium",
    //           80: "High",
    //           100: "Very High",
    //         };
    //         return customMap[value] || `${value} pcs`; // fallback to default
    //       },
    //     },
    //   },
    // ],
    tooltip: {
      shared: true,
      intersect: false,
      custom: function ({ series, dataPointIndex, w }) {
        return `
          <div style="padding: 8px;">
            <strong>${w.globals.labels[dataPointIndex]}</strong><br/>
            ${series[0][dataPointIndex]} units sold<br/>
            ₹ ${series[1][dataPointIndex].toLocaleString()}
          </div>`;
      },
    },
    colors: ["#AF52DE", "#3B82F6"], // Purple and Blue
  };

  const series = [
    {
      name: "Units Sold",
      type: "column",
      data: [73, 8, 45, 99, 12, 67, 34, 86, 25, 58],
    },
    {
      name: "Total Profit",
      type: "line",
      data: [73, 8, 45, 99, 12, 67, 34, 86, 25, 58],
    },
  ];

  return (
    <>
      <div className="w-full h-[550px] p-4 border border-grayBorder shadow-lg drop-shadow-lg">
        <h2 className="text-base sm:text-lg font-semibold mb-4">Sales Chart</h2>

        <Chart
          options={chartOptions}
          series={series}
          type="line"
          height={450}
        />
      </div>
    </>
  );
};

export default SalesChart;
