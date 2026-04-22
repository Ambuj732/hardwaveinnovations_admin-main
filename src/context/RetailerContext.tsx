/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

type RetailerContextType = {
//   RetailerPages: typeof LargeScreenMenu;
//   setRetailerPages: React.Dispatch<
//     React.SetStateAction<typeof LargeScreenMenu>
//   >;
  LargeScreenMenuToggle: boolean;
  setLargeScreenMenuToggle: React.Dispatch<React.SetStateAction<boolean>>;
  IsRetailerKYCDone: boolean;
  setIsRetailerKYCDone: React.Dispatch<React.SetStateAction<boolean>>;
  refreshRetailerPage: string;
  setRefreshRetailerPage: React.Dispatch<React.SetStateAction<string>>;
  RetailerRefresh: string;
  setRetailerRefresh: React.Dispatch<React.SetStateAction<string>>;
  SelectedRetailerMenu: string;
  setSelectedRetailerMenu: React.Dispatch<React.SetStateAction<string>>;

  // retailer-wallet
  AddFundToggle: boolean;
  setAddFundToggle: (value: boolean) => void;
  BalanceTransferToggle: boolean;
  setBalanceTransferToggle: (value: boolean) => void;
  balanceRequestToggle: boolean;
  setBalanceRequestToggle: (value: boolean) => void;
  SelectedFundTransaction: number;
  setSelectedFundTransaction: React.Dispatch<React.SetStateAction<number>>;
  SelectedTab: walletTabs;
  setSelectedTab: React.Dispatch<React.SetStateAction<walletTabs>>;
  WalletChange: string;
  setWalletChange: React.Dispatch<React.SetStateAction<string>>;

  // retailer-payout
  PayoutStep: string;
  setPayoutStep: React.Dispatch<React.SetStateAction<string>>;
  PayoutAmountModalToggle: boolean;
  setPayoutAmountModalToggle: React.Dispatch<React.SetStateAction<boolean>>;
  PayoutBenificiaryModalToggle: boolean;
  setPayoutBenificiaryModalToggle: React.Dispatch<
    React.SetStateAction<boolean>
  >;
  PayoutMoneyTransferTabs: string;
  setPayoutMoneyTransferTabs: React.Dispatch<React.SetStateAction<string>>;
  RegisteringCustModalToggle: boolean;
  setRegisteringCustModalToggle: React.Dispatch<React.SetStateAction<boolean>>;
  PayoutOTPToggle: boolean;
  setPayoutOTPToggle: React.Dispatch<React.SetStateAction<boolean>>;
  PayoutMobileNumber: string;
  setPayoutMobileNumber: React.Dispatch<React.SetStateAction<string>>;
  RetailerSpID: number;
  setRetailerSpID: React.Dispatch<React.SetStateAction<number>>;
  extraData: Record<string, unknown>;
  setExtraData: React.Dispatch<React.SetStateAction<Record<string, unknown>>>;
  payoutAllResponse: Record<string, unknown>;
  setPayoutAllResponse: React.Dispatch<
    React.SetStateAction<Record<string, unknown>>
  >;

  // retailer-dmt
  dmtStep: string;
  setDmtStep: React.Dispatch<React.SetStateAction<string>>;
  dmtAmountModalToggle: boolean;
  setDmtAmountModalToggle: React.Dispatch<React.SetStateAction<boolean>>;
  dmtBenificiaryModalToggle: boolean;
  setDmtBenificiaryModalToggle: React.Dispatch<React.SetStateAction<boolean>>;
  dmtMoneyTransferTabs: string;
  setDmtMoneyTransferTabs: React.Dispatch<React.SetStateAction<string>>;
  dmtOTPToggle: boolean;
  setDmtOTPToggle: React.Dispatch<React.SetStateAction<boolean>>;
  dmtMobileNumber: string;
  setDmtMobileNumber: React.Dispatch<React.SetStateAction<string>>;
  dmtAllResponse: Record<string, unknown>;
  setDmtAllResponse: React.Dispatch<
    React.SetStateAction<Record<string, unknown>>
  >;

  deleteModalOpen: boolean;
  setDeleteModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  deleteId: number;
  setDeleteId: React.Dispatch<React.SetStateAction<number>>;
};

const RetailerValueContext = createContext<RetailerContextType>(
  {} as RetailerContextType
);

type walletTabs =
  | "Transaction"
  | "Wallet"
  | "Withdrawal"
  | "FundRequest"
  | "TDS"
  | "Consolidated"
  | "Main"
  | "Pg"
  | "Cashin"
  | "Commission"
  | "Lien";

export function RetailerContext() {
  return useContext(RetailerValueContext);
}
export default function RetailerContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
//   const [RetailerPages, setRetailerPages] = useState(LargeScreenMenu);
  const [LargeScreenMenuToggle, setLargeScreenMenuToggle] = useState(false);
  const [RetailerRefresh, setRetailerRefresh] = useState("");
  const [IsRetailerKYCDone, setIsRetailerKYCDone] = useState(false);
  const [refreshRetailerPage, setRefreshRetailerPage] = useState<string>("");
  const [SelectedRetailerMenu, setSelectedRetailerMenu] = useState("");

  // retailer-wallet
  const [AddFundToggle, setAddFundToggles] = useState(false);
  const [BalanceTransferToggle, setBalanceTransferToggle] = useState(false);
  const [balanceRequestToggle, setBalanceRequestToggle] = useState(false);
  const [SelectedFundTransaction, setSelectedFundTransaction] = useState(0);
  const [SelectedTab, setSelectedTab] = useState<walletTabs>("Main");
  const [WalletChange, setWalletChange] = useState("");

  // retailer-payout
  const [PayoutStep, setPayoutStep] = useState("first");
  const [PayoutAmountModalToggle, setPayoutAmountModalToggle] = useState(false);
  const [PayoutBenificiaryModalToggle, setPayoutBenificiaryModalToggle] =
    useState(false);
  const [PayoutMoneyTransferTabs, setPayoutMoneyTransferTabs] =
    useState("mobile");
  const [PayoutOTPToggle, setPayoutOTPToggle] = useState(false);
  const [PayoutMobileNumber, setPayoutMobileNumber] = useState("");
  const [RegisteringCustModalToggle, setRegisteringCustModalToggle] =
    useState(false);
  const [RetailerSpID, setRetailerSpID] = useState(0);
  const [extraData, setExtraData] = useState({});
  const [payoutAllResponse, setPayoutAllResponse] = useState({});

  // retailer-dmt
  const [dmtStep, setDmtStep] = useState("first");
  const [dmtAmountModalToggle, setDmtAmountModalToggle] = useState(false);
  const [dmtBenificiaryModalToggle, setDmtBenificiaryModalToggle] =
    useState(false);
  const [dmtMoneyTransferTabs, setDmtMoneyTransferTabs] = useState("mobile");
  const [dmtOTPToggle, setDmtOTPToggle] = useState(false);
  const [dmtMobileNumber, setDmtMobileNumber] = useState("");
  const [dmtAllResponse, setDmtAllResponse] = useState({});

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(0);

  const setAddFundToggle = useCallback(
    (AddFundToggle: boolean) => {
      setAddFundToggles(AddFundToggle);
    },
    [AddFundToggle]
  );

  const value = useMemo(
    () => ({
    //   RetailerPages,
    //   setRetailerPages,
      LargeScreenMenuToggle,
      setLargeScreenMenuToggle,
      IsRetailerKYCDone,
      setIsRetailerKYCDone,
      refreshRetailerPage,
      setRefreshRetailerPage,
      RetailerRefresh,
      setRetailerRefresh,
      SelectedRetailerMenu,
      setSelectedRetailerMenu,

      // retailer-wallet
      AddFundToggle,
      setAddFundToggle,
      BalanceTransferToggle,
      setBalanceTransferToggle,
      balanceRequestToggle,
      setBalanceRequestToggle,
      SelectedFundTransaction,
      setSelectedFundTransaction,
      SelectedTab,
      setSelectedTab,
      WalletChange,
      setWalletChange,

      // retailer-payout
      PayoutStep,
      setPayoutStep,
      PayoutAmountModalToggle,
      setPayoutAmountModalToggle,
      PayoutBenificiaryModalToggle,
      setPayoutBenificiaryModalToggle,
      PayoutMoneyTransferTabs,
      setPayoutMoneyTransferTabs,
      RegisteringCustModalToggle,
      setRegisteringCustModalToggle,
      PayoutOTPToggle,
      setPayoutOTPToggle,
      PayoutMobileNumber,
      setPayoutMobileNumber,
      RetailerSpID,
      setRetailerSpID,
      extraData,
      setExtraData,
      payoutAllResponse,
      setPayoutAllResponse,

      // retailer-dmt
      dmtStep,
      setDmtStep,
      dmtAmountModalToggle,
      setDmtAmountModalToggle,
      dmtBenificiaryModalToggle,
      setDmtBenificiaryModalToggle,
      dmtMoneyTransferTabs,
      setDmtMoneyTransferTabs,
      dmtOTPToggle,
      setDmtOTPToggle,
      dmtMobileNumber,
      setDmtMobileNumber,
      dmtAllResponse,
      setDmtAllResponse,

      deleteModalOpen,
      setDeleteModalOpen,
      deleteId,
      setDeleteId,
    }),
    [
    //   RetailerPages,
      LargeScreenMenuToggle,
      IsRetailerKYCDone,
      RetailerRefresh,
      refreshRetailerPage,
      SelectedRetailerMenu,

      // retailer-wallet
      AddFundToggle,
      SelectedFundTransaction,
      balanceRequestToggle,
      SelectedTab,
      WalletChange,
      BalanceTransferToggle,

      // retailer-payout
      PayoutStep,
      PayoutAmountModalToggle,
      PayoutBenificiaryModalToggle,
      PayoutMoneyTransferTabs,
      RegisteringCustModalToggle,
      PayoutOTPToggle,
      PayoutMobileNumber,
      RetailerSpID,
      extraData,
      payoutAllResponse,

      // retailer-dmt
      dmtStep,
      dmtAmountModalToggle,
      dmtBenificiaryModalToggle,
      dmtMoneyTransferTabs,
      dmtOTPToggle,
      dmtMobileNumber,
      dmtAllResponse,

      deleteModalOpen,
      deleteId,
    ]
  );

  return (
    <RetailerValueContext.Provider value={value}>
      {children}
    </RetailerValueContext.Provider>
  );
}
