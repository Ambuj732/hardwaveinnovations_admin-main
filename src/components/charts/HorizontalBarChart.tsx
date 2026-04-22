"use client";

import React from "react";
import dynamic from "next/dynamic";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const HorizontalBarChart = () => {
  const chartOptions: ApexCharts.ApexOptions = {
    chart: {
      type: "bar",
      height: 350,
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        borderRadius: 4,
        borderRadiusApplication: "end",
        horizontal: true,
        barHeight: "70%",
        distributed: true,
      },
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      categories: ["Main Balance", "PG Balance", "Cash in", "Commission"],
    },
    colors: ["#3B82F6", "#EF4444", "#A855F7", "#22C55E", "#F97316"],
    legend: {
      show: true,
      position: "bottom",
    },
  };

  const series = [
    {
      name: "Amount",
      data: [1000, 500, 1600, 1100],
    },
  ];

  return (
    <div className="w-full h-full border border-grayBorder shadow-lg drop-shadow-lg p-4">
      <h2 className="text-base sm:text-lg font-semibold mb-4">
        Balance Overview
      </h2>
      <Chart options={chartOptions} series={series} type="bar" height={350} />
    </div>
  );
};

export default HorizontalBarChart;

// "use client";

// import React from "react";
// import Chart from "react-apexcharts";

// const HorizontalBarChart = () => {
//   const chartOptions: ApexCharts.ApexOptions = {
//     chart: {
//       type: "bar",
//       height: 350,
//     },
//     plotOptions: {
//       bar: {
//         borderRadius: 4,
//         borderRadiusApplication: "end",
//         horizontal: true,
//       },
//     },

//     title: {
//       text: undefined,
//     },

//     dataLabels: {
//       enabled: false,
//     },
//     stroke: {
//       width: [0, 4],
//     },

//     xaxis: {
//       categories: [
//         "South Korea",
//         "Canada",
//         "United Kingdom",
//         "Netherlands",
//         "Italy",
//         "France",
//         "Japan",
//         "United States",
//         "China",
//         "Germany",
//       ],
//     },

//     colors: ["#3B82F6", "#EF4444", "#A855F7", "#22C55E"],
//   };

//   const series = [
//     {
//       data: [400, 430, 448, 470, 540, 580, 690, 1100, 1200, 1380],
//     },
//   ];

//   return (
//     <>
//       <div className="w-full h-full border border-border shadow-lg drop-shadow-lg p-4">
//         <h2 className="text-base sm:text-lg font-semibold mb-4">Sales Chart</h2>

//         <Chart options={chartOptions} series={series} type="bar" height={350} />
//       </div>
//     </>
//   );
// };

// export default HorizontalBarChart;
