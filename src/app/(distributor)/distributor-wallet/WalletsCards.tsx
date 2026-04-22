import React, { useState } from "react";
import { PiEyeFill, PiEyeSlashFill } from "react-icons/pi";
import Image from "next/image";
import movetomain from "@/img/movetomain.svg";
import { DistributorContext } from "@/context/DistributorContext";
import { ToFixedTwo } from "@/lib/utils";

interface walletCardType {
  walletName: string;
  totalAmount: string;
  monthlyAmount: string;
  handleClickOnThreeDot: () => void;
}

type walletTabs = "Main" | "Commission";

export const WalletCard = ({
  walletName,
  totalAmount,
  handleClickOnThreeDot,
}: walletCardType) => {
  const { SelectedTab, setSelectedTab } = DistributorContext();
  const [EyeToggle, setEyeToggle] = useState("");

  const DistributorKeys: walletTabs = (() => {
    switch (walletName) {
      case "Main Balance":
        return "Main";
      case "Commission":
        return "Commission";
      default:
        return "Main";
    }
  })();
  return (
    <div
      className={`bg-white rounded-lg overflow-hidden border shadow-lg cursor-pointer ${
        SelectedTab === DistributorKeys
          ? "border-redColor"
          : "border-grayBorder"
      }`}
      onClick={() => {
        setSelectedTab(DistributorKeys as walletTabs);
      }}
    >
      <div className="flex justify-between items-center px-3 h-[40px] bg-grayColor gap-3 py-2">
        <div className="flex justify-start items-center gap-2">
          <h1 className=" text-font14 font-semibold">{walletName}</h1>
          <div
            className="rounded-full bg-redColor p-1 "
            onClick={() => {
              if (walletName === EyeToggle) {
                setEyeToggle("");
              } else {
                setEyeToggle(walletName);
              }
            }}
          >
            {walletName === EyeToggle ? (
              <PiEyeFill className="text-white cursor-pointer " />
            ) : (
              <PiEyeSlashFill className="text-white cursor-pointer" />
            )}
          </div>
        </div>

        <>
          {walletName !== "Main Balance" && (
            <>
              <div
                className="flex items-center gap-2 bg-redColor px-2 rounded-sm cursor-pointer"
                onClick={handleClickOnThreeDot}
              >
                <Image
                  src={movetomain}
                  alt="move to main"
                  width={30}
                  height={30}
                />
                <p className="text-white text-font10 font-bold">Move to main</p>
              </div>
            </>
          )}
        </>
      </div>
      <div className="px-3 py-2">
        <h1 className=" font-semibold">
          {walletName === EyeToggle ? "₹" + totalAmount : "*****"}
        </h1>
      </div>
    </div>
  );
};

const WalletsCards = ({
  handleClickOnThreeDot,
  allData,
}: {
  handleClickOnThreeDot: (handleKey: string) => void;
  allData: {
    wallet_data: {
      main_wallet: string;
      commission_wallet: string;
    };
  };
}) => {
  const walletData = [
    {
      walletName: "Main Balance",
      totalAmount: ToFixedTwo(allData?.wallet_data?.main_wallet),
      monthlyAmount: "0.00",
      handleKey: "main_balance",
    },
    {
      walletName: "Commission",
      totalAmount: ToFixedTwo(allData?.wallet_data?.commission_wallet),
      monthlyAmount: "0.00",
      handleKey: "commission_wallet",
    },
  ];
  return (
    <div className="grid gap-5">
      {walletData?.map(
        ({ walletName, totalAmount, monthlyAmount, handleKey }) => (
          <WalletCard
            key={handleKey}
            walletName={walletName}
            totalAmount={totalAmount}
            monthlyAmount={monthlyAmount}
            handleClickOnThreeDot={() => handleClickOnThreeDot(handleKey)}
          />
        )
      )}
    </div>
  );
};

export default WalletsCards;
