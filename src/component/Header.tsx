"use client";
import logo from "@/img/logo.svg";
import smallLogo from "@/img/small-logo.svg";
import user from "@/img/user.png";
import Image from "next/image";
import React, { useRef, useState } from "react";
import { HiMiniBars3BottomRight } from "react-icons/hi2";
import useOnClickOutside from "use-onclickoutside";
import WalletDropdown from "./WalletDropdown";
import useAdminAllGetData from "@/hooks/AdminHooks/useAdminAllGetData";
import { handleBackToStart } from "@/apis/authApis/LoginApis";
import MobileNavbar from "./global/MobileNavbar";

export type AllDataType = {
  pu_name: string;
  partner_category: string;
  wallet_data: {
    cashin_wallet: number;
    pg_wallet: number;
    main_wallet: number;
    commission_wallet: number;
    total_amount: number;
    os_wallet: number;
  };
  pu_role: string[];
  pu_contact_no: string;
};

const Header = () => {
  const [userAvtOpen, setUserAvtOpen] = useState(false);
  const [sidebar, setSidebar] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useOnClickOutside(ref as React.RefObject<HTMLElement>, () => {
    setUserAvtOpen(false);
  });

  const { allData } = useAdminAllGetData({
    URL: "admin_hub/profile/user-profile/",
  });

  return (
    <>
      <MobileNavbar setMobileDrp={setSidebar} mobileDrp={sidebar} />
      <div className="w-full bg-white px-3 md:px-5 py-2 border-b border-lineColor">
        <div className="w-full flex justify-between items-center">
          <div className="relative flex items-center gap-x-3">
            <Image
              src={logo}
              width={0}
              height={0}
              alt=""
              className="max-w-[150px] w-full hidden md:block"
            />
            <Image
              src={smallLogo}
              width={0}
              height={0}
              alt=""
              className="max-w-[150px] w-full md:hidden block"
            />
            <div className="relative hidden md:block">
              <h5 className="text-font15 lg:text-font18 text-textColor capitalize font-bold">
                {(allData as AllDataType)?.pu_name}
              </h5>
              <p className="text-[13px] text-textColor">
                {(allData as AllDataType)?.partner_category || "ADMIN"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-x-3">
            <WalletDropdown
              walletData={(allData as AllDataType)?.wallet_data ?? undefined}
            />
            <div
              ref={ref}
              className="max-w-[40px] w-full h-[40px] flex justify-center items-center border border-lineColor p-[2px] shadow-md rounded-[2px] cursor-pointer relative"
              onClick={() => setUserAvtOpen(!userAvtOpen)}
            >
              <Image src={user} width={0} height={0} alt="" />
              {userAvtOpen && (
                <div className="absolute top-[40px] border border-lineColor shadow-lg min-w-[120px] right-0 bg-white z-60">
                  <ul>
                    <li className="w-full">
                      <span
                        onClick={() => {
                          localStorage?.clear();
                          handleBackToStart();
                        }}
                        className="w-full flex text-textColor text-font14 capitalize px-3 py-[6px] font-medium hover:bg-lineColor/30"
                      >
                        logout
                      </span>
                    </li>
                  </ul>
                </div>
              )}
            </div>
            <div
              className="w-[40px] h-[40px] md:hidden flex justify-center items-center border border-lineColor p-[2px] shadow-md rounded-[2px] cursor-pointer relative"
              onClick={() => setSidebar(!sidebar)}
            >
              <HiMiniBars3BottomRight className="size-5" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
