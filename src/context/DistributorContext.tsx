"use client";
import { createContext, useContext, useMemo, useState } from "react";

type DistributorContextType = {
  // retailer-wallet
  AddFundToggle: boolean;
  setAddFundToggle: (value: boolean) => void;
  SelectedFundTransaction: number;
  setSelectedFundTransaction: (value: number) => void;
  distributorReload: Record<string, unknown>;
  setDistributorReload: React.Dispatch<
    React.SetStateAction<Record<string, unknown>>
  >;
  topUpModal: boolean;
  setTopUpModal: React.Dispatch<React.SetStateAction<boolean>>;
  distributorWalletChange: string;
  setDistributorWalletChange: React.Dispatch<React.SetStateAction<string>>;
  VerifyPhoneNumberDistributor: Record<string, unknown>;
  setVerifyPhoneNumberDistributor: React.Dispatch<
    React.SetStateAction<Record<string, unknown>>
  >;

  VerifyEmailDistributor: Record<string, unknown>;
  setVerifyEmailDistributor: React.Dispatch<
    React.SetStateAction<Record<string, unknown>>
  >;

  DistributorVerifyOtpData: Record<string, unknown>;
  setDistributorVerifyOtpData: React.Dispatch<
    React.SetStateAction<Record<string, unknown>>
  >;

  DistributorPancardData: Record<string, unknown>;
  setDistributorPancardData: React.Dispatch<
    React.SetStateAction<Record<string, unknown>>
  >;

  SelectedTab: walletTabs;
  setSelectedTab: React.Dispatch<React.SetStateAction<walletTabs>>;
  refreshRetailerPage: string;
  setRefreshRetailerPage: React.Dispatch<React.SetStateAction<string>>;
};

const DistributorValueContext = createContext<DistributorContextType>(
  {} as DistributorContextType
);

type walletTabs = "Main" | "Commission" | "FundRequest";

export function DistributorContext() {
  return useContext(DistributorValueContext);
}
export default function DistributorContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // retailer-wallet
  const [AddFundToggle, setAddFundToggle] = useState(false);
  const [SelectedFundTransaction, setSelectedFundTransaction] = useState(0);
  const [distributorReload, setDistributorReload] = useState({});
  const [topUpModal, setTopUpModal] = useState(false);
  const [distributorWalletChange, setDistributorWalletChange] = useState("");
  const [SelectedTab, setSelectedTab] = useState<walletTabs>("Main");
  const [refreshRetailerPage, setRefreshRetailerPage] = useState<string>("");

  const [VerifyPhoneNumberDistributor, setVerifyPhoneNumberDistributor] =
    useState({});
  const [VerifyEmailDistributor, setVerifyEmailDistributor] = useState({});
  const [DistributorVerifyOtpData, setDistributorVerifyOtpData] = useState({});
  const [DistributorPancardData, setDistributorPancardData] = useState({});

  const value = useMemo(
    () => ({
      // retailer-wallet
      AddFundToggle,
      setAddFundToggle,
      SelectedFundTransaction,
      setSelectedFundTransaction,
      distributorReload,
      setDistributorReload,
      topUpModal,
      setTopUpModal,
      distributorWalletChange,
      setDistributorWalletChange,
      VerifyPhoneNumberDistributor,
      setVerifyPhoneNumberDistributor,
      VerifyEmailDistributor,
      setVerifyEmailDistributor,
      DistributorVerifyOtpData,
      setDistributorVerifyOtpData,
      DistributorPancardData,
      setDistributorPancardData,
      SelectedTab,
      setSelectedTab,
      refreshRetailerPage,
      setRefreshRetailerPage,
    }),
    [
      // retailer-wallet
      AddFundToggle,
      SelectedFundTransaction,
      distributorReload,
      topUpModal,
      distributorWalletChange,
      VerifyPhoneNumberDistributor,
      VerifyEmailDistributor,
      DistributorVerifyOtpData,
      DistributorPancardData,
      SelectedTab,
      refreshRetailerPage,
    ]
  );

  return (
    <DistributorValueContext.Provider value={value}>
      {children}
    </DistributorValueContext.Provider>
  );
}
