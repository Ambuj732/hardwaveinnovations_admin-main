"use client";
import { useEffect, useState } from "react";
import { getDistributorDashboarddata } from "@/apis/distributorApis/RetailerDashboardApis";
import toast from "react-hot-toast";
import SalesChart from "@/components/charts/SalesChart";
import QuickAction from "./QuickAction";
import TransactionsCards from "./TransactionsCards";
import { NewsPart } from "./NewsPart";
import DistributorHorizontalBarChart from "./DistributorHorizontalBarChart";
import LoginActivity from "./LoginActivity";

const DistributorDashboard = () => {
  const [dashboardData, setDashboardData] = useState();

  const getDashboardData = async () => {
    const response = await getDistributorDashboarddata();
    if (response?.st) {
      setDashboardData(response?.data);
    } else {
      toast.error(response?.msg || "Something went wrong 1111");
    }
  };

  useEffect(() => {
    getDashboardData();
  }, []);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4 grid-rows-1 horizontal-scroll">
        <div className="md:col-span-4 gap-4 grid">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <SalesChart />
            </div>
            <div className="border border-grayBorder h-full shadow-lg drop-shadow-lg overflow-auto p-2 sm:p-4 flex justify-center items-center">
              <p className="text-font16 font-semibold text-center uppercase">
                coming soon...
              </p>
            </div>
            {/* <Categories
              dashboardData={dashboardData as unknown as CategoriesProps}
            /> */}
          </div>
        </div>
        <div className="md:col-span-2 grid grid-cols-1 gap-4">
          <QuickAction />
          <TransactionsCards
            dashboardData={
              dashboardData as unknown as {
                downline_counts: {
                  super_distributor: number;
                  master_distributor: number;
                  distributor: number;
                  retailer: number;
                };
              }
            }
          />
        </div>

        <div className="md:col-span-2">
          <NewsPart />
        </div>
        <div className="md:col-span-4 ">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <DistributorHorizontalBarChart />
            </div>
            <LoginActivity />
          </div>
        </div>
      </div>
    </>
  );
};

export default DistributorDashboard;
