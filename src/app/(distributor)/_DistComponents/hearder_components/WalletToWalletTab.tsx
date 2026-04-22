import useDistributorAllGetData from "@/hooks/DistributorHooks/useDistributorAllGetData";
import React from "react";

type DataType = {
  wallet_data: {
    cashin_wallet: number;
    pg_wallet: number;
  };
};

const WalletToWalletTab = ({
  BalanceTransferTab,
  setBalanceTransferTab,
}: {
  BalanceTransferTab: string;
  setBalanceTransferTab: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const { allData } = useDistributorAllGetData({
    URL: "admin_hub/profile/user-profile/",
  });
  return (
    <div className="mb-2 ">
      <>
        <div className="flex justify-start items-center gap-3 ">
          <div
            className={`flex justify-start items-center gap-2 border  rounded-full py-2 px-3 ${
              BalanceTransferTab === "cashin_wallet"
                ? "border-redColor"
                : "border-grayBorder"
            }`}
          >
            <input
              type="radio"
              checked={BalanceTransferTab === "cashin_wallet"}
              className=" accent-redColor border border-redColor  !outline-none checked:shadow-md"
              onChange={() => {
                setBalanceTransferTab("cashin_wallet");
              }}
            />
            <div>
              <h1 className="font-semibold text-font12 whitespace-nowrap">
                Cashin
              </h1>
              <p className="text-font12">
                ₹{(allData as DataType)?.wallet_data?.cashin_wallet}
              </p>
            </div>
          </div>

          <div
            className={`flex justify-start items-center gap-2 border  rounded-full py-2 px-3 ${
              BalanceTransferTab === "pg_wallet"
                ? "border-redColor"
                : "border-grayBorder"
            }`}
          >
            <input
              type="radio"
              checked={BalanceTransferTab === "pg_wallet"}
              className=" accent-redColor border border-redColor  !outline-none checked:shadow-md"
              onChange={() => {
                setBalanceTransferTab("pg_wallet");
              }}
            />
            <div>
              <h1 className="font-semibold text-font12 whitespace-nowrap">
                PG Balance
              </h1>
              <p className="text-font12">
                ₹{(allData as DataType)?.wallet_data?.pg_wallet}
              </p>
            </div>
          </div>
        </div>
      </>
    </div>
  );
};

export default WalletToWalletTab;

//!! ===================================================== do not delete=================
{
  /* <div
            className={`flex justify-start items-center gap-2 border  rounded-full py-2 px-3 ${
              BalanceTransferTab === "mobile" ? "border-[--darkBlue]" : ""
            }`}
          >
            <input
              type="radio"
              checked={BalanceTransferTab === "Main"}
              className=" accent-[--darkBlue] border border-[--darkBlue]  !outline-none checked:shadow-md"
              onClick={() => {
                setBalanceTransferTab("Main");
              }}
            />
            <div>
              <h1 className="rt-label">Main Balance</h1>
              <p className="text-[12px]">
                ₹{allData?.wallet_data?.main_wallet}
              </p>
            </div>
          </div>
          <div
            className={`flex justify-start items-center gap-2 border  rounded-full py-2 px-3 ${
              BalanceTransferTab === "Commission" ? "border-[--darkBlue]" : ""
            }`}
          >
            <input
              type="radio"
              checked={BalanceTransferTab === "Commission"}
              className=" accent-[--darkBlue] border border-[--darkBlue]  !outline-none checked:shadow-md"
              onClick={() => {
                setBalanceTransferTab("Commission");
              }}
            />
            <div>
              <h1 className="rt-label">Commission</h1>
              <p className="text-[12px]">
                ₹{allData?.wallet_data?.commission_wallet}
              </p>
            </div>
          </div> */
}
//!!  ===================================================== do not delete=================
