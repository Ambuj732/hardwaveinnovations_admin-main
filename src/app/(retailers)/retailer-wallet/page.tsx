"use client";
import { useState } from "react";
import RetailersBreadcrumb from "../_components/global_components/RetailersBreadcrumb";
import WalletCard from "./WalletCard";
import WalletTable from "./WalletTable";
import WalletModal from "./WalletModal";
import FundModal from "@/app/(admin)/admin-capital/FundModal";
import BalanceTransferModal from "../_components/global_components/BalanceTransferModal";
const Page = () => {
  const [walt, setWalt] = useState(false);
  const [fundTransfer, setFundTransfer] = useState(false);
  const [transferMdl, setTransferMdl] = useState(false);
  const [loading, setLoading] = useState(false);
  return (
    <>
      <WalletModal setWalletModal={setWalt} walletModal={walt} />
      <BalanceTransferModal
        setTransfer={setTransferMdl}
        Transfer={transferMdl}
      />
      <FundModal setToggle={setFundTransfer} toggle={fundTransfer} />
      <div className="w-full h-full">
        <RetailersBreadcrumb
          firstLink="Retailer /"
          mainLink="ledger overview"
          title="ledger overview"
          fundRequest={true}
          fundTransfer={true}
          OnTransferModal={() => setTransferMdl(!transferMdl)}
          fundRequestModal={() => setFundTransfer(!fundTransfer)}
        />
        <div className="overflow-auto h-[calc(100%-38px)] md:h-[calc(100%-59px)] relative horizontal-scroll">
          <div className="grid grid-cols-12 h-full ">
            <div className="col-span-full md:col-span-5 lg:col-span-4 xl:col-span-4 2xl:col-span-3 md:h-full md:overflow-auto">
              <div className="h-full overflow-auto horizontal-scroll relative w-full border-t md:border-t-0 md:border-e border-lineColor p-2 md:p-3">
                <div className="w-full">
                  <WalletCard
                    title="Main Balance"
                    TotalAmount="15,542.00"
                    OnWalletModal={() => setWalt(!walt)}
                    buttonIcon={true}
                  />
                  <WalletCard
                    title="PG Balance"
                    TotalAmount="15,542.00"
                    OnWalletModal={() => setWalt(!walt)}
                    buttonIcon={false}
                  />
                </div>
              </div>
            </div>
            <div className="col-span-full md:col-span-7 lg:col-span-8 xl:col-span-8 2xl:col-span-9 md:h-full md:overflow-auto">
              <WalletTable />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Page;
