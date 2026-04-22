"use client";
import React from "react";
import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });
interface Props {
  startAngle?: number;
  endAngle?: number;
  graphColors?: string[];
  graphLabels?: string[];
  graphTitle?: {
    align?: "center" | "left" | "right";
    text?: string;
    offsetX?: number;
    offsetY?: number;
    margin?: number;
    floating?: boolean;
    style?: {
      fontSize?: string;
      fontWeight?: string;
      color?: string;
      fontFamily?: string;
    };
  };
  graphSubTitle?: {
    align?: "center" | "left" | "right";
    text?: string;
    offsetX?: number;
    offsetY?: number;
    margin?: number;
    floating?: boolean;
    style?: {
      fontSize?: string;
      fontWeight?: string;
      color?: string;
      fontFamily?: string;
    };
  };
  chartSeries: number[];
  chartHeight: string;
  chartWidth: string;
}
const PieCharts = ({
  startAngle,
  endAngle,
  graphColors,
  graphLabels,
  graphTitle,
  graphSubTitle,
  chartSeries,
  chartHeight,
  chartWidth,
}: Props) => {
  const chartOptions: ApexOptions = {
    chart: {
      type: "donut",
      offsetY: 0,
    },
    plotOptions: {
      pie: {
        startAngle: startAngle,
        endAngle: endAngle,
        donut: {
          size: "60%",
        },
        expandOnClick: false,
      },
    },
    fill: {
      colors: graphColors,
    },
    stroke: {
      lineCap: "round",
      width: 0,
    },
    labels: graphLabels,
    legend: {
      show: false,
    },
    title: graphTitle,
    subtitle: graphSubTitle,
    dataLabels: {
      enabled: false,
    },
    tooltip: {
      enabled: true,
      fillSeriesColor: false,
      hideEmptySeries: false,
    },
    states: {
      active: {
        filter: {
          type: "none",
        },
      },
      hover: {
        filter: {
          type: "none",
        },
      },
    },
  };

  return (
    <Chart
      options={chartOptions}
      series={chartSeries}
      type="donut"
      height={chartHeight}
      width={chartWidth}
    />
  );
};

export default PieCharts;
