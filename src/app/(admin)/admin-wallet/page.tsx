"use client";
import useAdminAllGetData from "@/hooks/AdminHooks/useAdminAllGetData";
import { useState } from "react";
import { PiEyeFill, PiEyeSlashFill } from "react-icons/pi";
import withAdminContent from "../_AdminComponent/adminLayout/withAdminContent";
import WalletTable from "./WalletTable";

interface Props {
  wallet_data: {
    main_wallet: string;
  };
}

const EnhancedWalletTable = withAdminContent(
  WalletTable,
  "admin_hub/wallet/wallet-transaction/"
);
const Page = () => {
  const [EyeToggle, setEyeToggle] = useState("");
  const { allData } = useAdminAllGetData({
    URL: "admin_hub/profile/user-profile/",
  });
  return (
    <div className="w-full h-full">
      <div className="w-full border-b border-lineColor px-2 md:px-3 py-[6px] flex justify-between items-center bg-white">
        <div className="relative">
          <div className="mb-1 w-full hidden md:block">
            <ul className="flex items-center justify-start">
              <li className="text-[12px] font-normal text-textColor capitalize">
                ledger /
              </li>
              <li className="text-[12px] font-normal text-redColor capitalize">
                Wallet
              </li>
            </ul>
          </div>
          <h5 className="text-font16 text-textColor font-semibold uppercase">
            Wallet
          </h5>
        </div>
        <div className="relative flex items-center gap-x-2">
          <div className="flex items-center justify-start gap-x-2">
            <h6 className="text-textColor text-[17px] font-semibold">
              {"Main" === EyeToggle
                ? "₹" + (allData as unknown as Props)?.wallet_data?.main_wallet
                : "*****"}
            </h6>
            <div className="flex items-center gap-x-2">
              <div
                className="w-[27px] h-[27px] border border-redColor bg-redColor flex items-center justify-center rounded-full cursor-pointer"
                onClick={() => {
                  if ("Main" === EyeToggle) {
                    setEyeToggle("");
                  } else {
                    setEyeToggle("Main");
                  }
                }}
              >
                {"Main" === EyeToggle ? (
                  <PiEyeFill className="text-white cursor-pointer " />
                ) : (
                  <PiEyeSlashFill className="text-white cursor-pointer" />
                )}
              </div>
              <h6 className="text-textColor text-[17px] font-semibold capitalize">
                main Balance
              </h6>
            </div>
          </div>
        </div>
      </div>
      <EnhancedWalletTable />
    </div>
  );
};

export default Page;
