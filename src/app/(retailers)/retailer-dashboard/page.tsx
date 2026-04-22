"use client";
import TableLayout from "@/component/global/TableLayout";
import Announcement from "./Announcement";
import Categories from "./Categories";
import QuickAction from "./QuickAction";
import RetailerLoginActivity from "./RetailerLoginActivity";
import RetailerSalesChart from "./RetailerSalesChart";
import RetailerSummaryBox from "./RetailerSummaryBox";
import BalanceOverview from "./BalanceOverview";
import RetailerBankList from "./RetailerBankList";
import { useState } from "react";
import BalanceTransferModal from "../_components/global_components/BalanceTransferModal";
import FundModal from "@/app/(admin)/admin-capital/FundModal";
import BalanceRequest from "./BalanceRequest";
const summaryArray = [
  {
    bgColor: "bg-redColor",
    label: "Today Transactions",
    amount: "1254",
  },
  { bgColor: "bg-cyan", label: "Today Volume", amount: "587" },
  { bgColor: "bg-orange", label: "Today Earning", amount: "5875" },
  { bgColor: "bg-greenColor", label: "Today Paid Charges", amount: "4874" },
  { bgColor: "bg-indigo", label: "MTD Earning", amount: "58745" },
  { bgColor: "bg-purple", label: "MTD Paid Charges", amount: "58745" },
  { bgColor: "bg-brown", label: "MTD Volume", amount: "874" },
  { bgColor: "bg-mint", label: "Withdrawal Volume", amount: "0" },
];
const Page = () => {
  const [modalTransfer, setModalTransfer] = useState(false);
  const [fundModal, setFundModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [balanceReq, setBalanceReq] = useState(false);
  return (
    <>
      <BalanceRequest
        setRequestModal={setBalanceReq}
        requestModal={balanceReq}
        loading={loading}
        setLoading={setLoading}
      />
      <BalanceTransferModal
        setTransfer={setModalTransfer}
        Transfer={modalTransfer}
      />
      <FundModal setToggle={setFundModal} toggle={fundModal} />
      <TableLayout ClassName="!h-[calc(100%-0px)] bg-lightgray">
        <div className="overflow-auto h-full shadow-inner horizontal-scroll relative">
          <div className="w-full h-full p-2">
            <div className="grid grid-cols-12 gap-x-4">
              <div className="col-span-full lg:col-span-8">
                <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-x-2">
                  {summaryArray.map((item, index) => (
                    <RetailerSummaryBox
                      key={index}
                      bgColor={item.bgColor}
                      label={item.label}
                      amount={item.amount}
                    />
                  ))}
                </div>
              </div>
              <div className="col-span-full lg:col-span-4">
                <QuickAction
                  OnTransferModal={() => setModalTransfer(!modalTransfer)}
                  OnFundModal={() => setFundModal(!fundModal)}
                  OnRequest={() => setBalanceReq(!balanceReq)}
                />
              </div>
            </div>
            <div className="grid grid-cols-12 gap-x-4">
              <div className="col-span-full lg:col-span-8">
                <div className="grid grid-cols-12 gap-x-3">
                  <div className="col-span-full md:col-span-8">
                    <RetailerSalesChart />
                  </div>
                  <div className="col-span-full md:col-span-4">
                    <Categories />
                  </div>
                </div>
              </div>
              <div className="col-span-full lg:col-span-4">
                <Announcement />
              </div>
            </div>
            <div className="grid grid-cols-12 gap-x-4">
              <div className="col-span-full lg:col-span-8">
                <div className="grid grid-cols-12 gap-x-3">
                  <div className="col-span-full md:col-span-8">
                    <BalanceOverview />
                  </div>
                  <div className="col-span-full md:col-span-4">
                    <RetailerBankList />
                  </div>
                </div>
              </div>
              <div className="col-span-full lg:col-span-4">
                <RetailerLoginActivity />
              </div>
            </div>
          </div>
        </div>
      </TableLayout>
    </>
  );
};

export default Page;
