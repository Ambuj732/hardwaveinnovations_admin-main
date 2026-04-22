"use client";
import React, { useState } from "react";
// import ModalWrapperOverflow from "@/components/modal/ModalWrapperOverflow";
import PgTable from "./PgTable";
import WalletsCards from "./WalletsCards";
import WalletTransferModal from "./_walletComponents/WalletTransferModal";
import withDistributorContent from "../_DistComponents/distributorlayouts/withDistributorContent";
import useDistributorAllGetData from "@/hooks/DistributorHooks/useDistributorAllGetData";
import { DistributorContext } from "@/context/DistributorContext";
import DistributorMaincontent from "../_DistComponents/distributorlayouts/MainPage.tsx/DistributorMaincontent";
import DistributorPageHeader from "../_DistComponents/distributorlayouts/MainPage.tsx/DistributorPageHeader";
import ModalWrapperOverflow from "@/components/modal/ModalWrapperOverflow";

const DistributorWalletPage = () => {
  const { SelectedTab } = DistributorContext();

  const [listOfServiceModel, setListOfServiceModel] = useState(false);

  const [WalletTransfer, setWalletTransfer] = useState(false);
  const [SelectedWalletTransfer, setSelectedWalletTransfer] = useState("");

  const DistributorKeys = (() => {
    switch (SelectedTab) {
      case "Commission":
        return "commission_wallet";
      case "Main":
        return "main_wallet";
      default:
        return "main_wallet";
    }
  })();

  const EnhancedAepsTable = withDistributorContent(
    PgTable,
    "admin_hub/wallet/wallet-transaction/",
    "",
    "h-[calc(100%-150px)] lg:h-[calc(100%-150px)]",
    { wallet: DistributorKeys },
    DistributorKeys
  );

  const {
    allData: walletData,
  }: {
    allData: {
      wallet_data: {
        main_wallet: string;
        pg_wallet: string;
        cashin_wallet: string;
        commission_wallet: string;
      };
    } | null;
  } = useDistributorAllGetData({
    URL: "admin_hub/profile/user-profile/",
    refresh: "",
  });

  return (
    <>
      {listOfServiceModel && (
        <ModalWrapperOverflow
          model={listOfServiceModel}
          modeltitle="Lic Premium"
          handleClose={() => {
            setListOfServiceModel(false);
          }}
        >
          <div className="p-2">
            <WalletsCards
              allData={
                walletData || {
                  wallet_data: {
                    main_wallet: "",
                    pg_wallet: "",
                    cashin_wallet: "",
                    commission_wallet: "",
                  },
                }
              }
              handleClickOnThreeDot={(value: string) => {
                setWalletTransfer(true);
                setSelectedWalletTransfer(value);
              }}
            />
          </div>
        </ModalWrapperOverflow>
      )}

      {WalletTransfer && (
        <WalletTransferModal
          toggle={WalletTransfer}
          setToggle={setWalletTransfer}
          SelectedWalletTransfer={SelectedWalletTransfer}
          showAmount={walletData?.wallet_data || {}}
        />
      )}

      <DistributorMaincontent>
        <DistributorPageHeader
          largeTitle="ledger overview"
          smallTitle={["Distributor", SelectedTab]}
        >
          <div className="flex items-center gap-2 lg:hidden">
            {/* <a
              type="button"
              className="btn-blue min-h-4 hidden lg:block"
              onClick={() => {
                setAddFundToggle(true);
              }}
            >
              add fund request
            </a>
            <a
              type="button"
              className="btn-blue min-h-4 hidden lg:block"
              onClick={() => {
                setTopUpModal(true);
              }}
            >
              top up
            </a> */}
            <a
              type="button"
              onClick={() => setListOfServiceModel(true)}
              className="btn-red lg:hidden min-h-5 text-font12"
            >
              view wallet
            </a>
          </div>
        </DistributorPageHeader>
        <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] w-full h-full grid-rows-1 divide-x divide-border">
          <div className="h-[calc(100%-45px)] md:h-[calc(100%-50px)] overflow-y-auto horizontal-scroll border-r border-grayBorder hidden lg:block p-2">
            <WalletsCards
              allData={
                walletData || {
                  wallet_data: {
                    main_wallet: "",
                    commission_wallet: "",
                  },
                }
              }
              handleClickOnThreeDot={(value: string) => {
                setWalletTransfer(true);
                setSelectedWalletTransfer(value);
              }}
            />
          </div>
          <EnhancedAepsTable />
        </div>
      </DistributorMaincontent>
    </>
  );
};

export default DistributorWalletPage;
