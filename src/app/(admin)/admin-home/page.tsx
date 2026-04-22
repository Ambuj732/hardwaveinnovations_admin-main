"use client";
import React, { useState } from "react";
import SummaryBox from "./SummaryBox";
import { PiHandCoinsFill } from "react-icons/pi";
import WalletAdmin from "./WalletAdmin";
import LoginActivity from "./LoginActivity";
import TableLayout from "@/component/global/TableLayout";
import TableSection from "./TableSection";
import SalesChart from "./SalesChart";
import CreditDebitModal from "./CreditDebitModal";
import useAdminAllGetData from "@/hooks/AdminHooks/useAdminAllGetData";
import CustomPieChart from "./Chart";

interface TotalDownlineStats {
  super_distributor: number;
  master_distributor: number;
  retailer: number;
  distributor: number;
}

interface TodayDownlineStats {
  today_super_distributor: number;
  today_master_distributor: number;
  today_retailer: number;
  today_distributor: number;
  today_total: number;
}

interface VolumeStats {
  total_balance: number;
  main_balance: number;
  pg_balance: number;
  cashin_balance: number;
  commission_balance: number;
}

interface TotalDownlineProps {
  results: {
    fund_request: number;
    kyc_user_request: number;
    count_pending_bank: number;
    total_downline: TotalDownlineStats;
    volume: VolumeStats;
    today_downline: TodayDownlineStats;
  };
}

const AdminHomePage = () => {
  const [crDrModal, setCrDrModal] = useState(false);

  const { allData } = useAdminAllGetData({
    URL: "admin_hub/admin/dashboard/",
  }) as { allData: TotalDownlineProps | null };

  return (
    <>
      {crDrModal && (
        <CreditDebitModal
          bannerModel={crDrModal}
          setBannerModel={setCrDrModal}
          fromDashboard
        />
      )}
      <TableLayout ClassName="!h-[calc(100%-0px)]">
        <div className="overflow-auto h-full shadow-inner horizontal-scroll relative">
          <div className="w-full h-full p-1">
            <div className="border border-lineColor shadow-md w-full mb-3 p-2 rounded-sm">
              <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-x-2">
                <SummaryBox
                  totalDownline={
                    allData?.results?.total_downline as TotalDownlineStats
                  }
                />
                <div
                  className="w-full rounded-sm p-3 shadow-md flex mb-2 lg:mb-0 items-center justify-center border border-[#437ef6] bg-[#437ef6] cursor-pointer"
                  onClick={() => setCrDrModal(!crDrModal)}
                >
                  <p className="text-white text-font16 font-semibold flex flex-wrap items-center">
                    <span className="text-font25 leading-[35px] text-white font-semibold me-2">
                      <PiHandCoinsFill />
                    </span>
                    Manually Credit Debit
                  </p>
                </div>
              </div>
            </div>
            <div className="w-full">
              <div className="grid grid-cols-12 gap-x-2">
                <div className="col-span-full lg:col-span-8 xl:col-span-9">
                  <TableSection />
                  <SalesChart />
                </div>
                <div className="col-span-full lg:col-span-4 xl:col-span-3">
                  <div className="grid md:grid-cols-2 lg:grid-cols-1 gap-x-2">
                    <WalletAdmin
                      volume={allData?.results?.volume as VolumeStats}
                    />
                    <CustomPieChart
                      today_downline={
                        allData?.results?.today_downline as TodayDownlineStats
                      }
                    />
                  </div>
                  <LoginActivity />
                </div>
              </div>
            </div>
          </div>
        </div>
      </TableLayout>
    </>
  );
};

export default AdminHomePage;
