"use client";
import walletImg from "@/img/wallet.png";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useRef, useState } from "react";
import { TiArrowSortedDown, TiArrowSortedUp } from "react-icons/ti";
import useOnClickOutside from "use-onclickoutside";
interface WalletComponentProps {
  walletData?: {
    main_wallet?: number;
    commission_wallet?: number;
    total_amount?: number;
  };
}

const WalletDropdown = ({ walletData }: WalletComponentProps) => {
  const [wallet, setWallet] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const walletItems = [
    {
      label: "Main Balance",
      balance: walletData?.main_wallet || 0,
      route: "/admin-wallet",
    },
  ];

  useOnClickOutside(ref as React.RefObject<HTMLElement>, () => {
    setWallet(false);
  });
  return (
    <div
      ref={ref}
      className="relative border border-lineColor min-w-[155px] flex items-center h-[40px] rounded-[2px] cursor-pointer bg-white shadow-md"
      onClick={() => {
        setWallet(!wallet);
      }}
    >
      <div className="flex items-center px-1 py-2 gap-x-2 w-full">
        <Image
          src={walletImg}
          width={0}
          height={0}
          alt=""
          className="max-w-[32px] w-full"
        />
        <div className="flex items-center justify-between w-full">
          <p className="text-font14 font-semibold">
            {" "}
            {walletData?.total_amount || 0}
          </p>

          {wallet ? (
            <TiArrowSortedUp className="text-redColor size-6" />
          ) : (
            <TiArrowSortedDown className="text-redColor size-6" />
          )}
        </div>
      </div>
      {wallet &&
        walletItems &&
        walletItems?.map((item, idx) => (
          <div
            key={idx}
            className="absolute w-full border border-lineColor shadow-lg right-0 top-[40px] bg-white z-50"
          >
            <ul>
              <li
                className="px-2 py-[6px] w-full  text-textColor hover:bg-lineColor/30 border-b border-lineColor"
                onClick={() => router.push("/admin-wallet")}
              >
                <h6 className="text-font14 font-medium capitalize">
                  main balance
                </h6>
                <p className="text-[13px] font-normal"> {item.balance}</p>
              </li>
            </ul>
          </div>
        ))}
    </div>
  );
};

export default WalletDropdown;
