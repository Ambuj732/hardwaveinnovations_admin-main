"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLocalStorage } from "usehooks-ts";
import WalletComponent from "./WalletComponent";
import {
  handleBackToAdmin,
  handleBackToRetailer,
} from "@/apis/distributorApis/distributorExtraApis";
import DistributorAvatar from "./DistributorAvatar";
import useDistributorAllGetData from "@/hooks/DistributorHooks/useDistributorAllGetData";
// import SwitchImage from "@/images/switchImage.svg";
import logo from "@/img/logo.svg";

export type AllDataType = {
  pu_name: string;
  partner_category: string;
  pud_unique_id: string;
  wallet_data: {
    cashin_wallet: number;
    pg_wallet: number;
    main_wallet: number;
    commission_wallet: number;
    total_amount: number;
    os_wallet: number;
  };
  pu_roles: string[];
  pu_contact_no: string;
};

const DistributorHeader = () => {
  const [isSessionBypass] = useLocalStorage("isSessionBypass", "");
  const [isRetailerSwitch] = useLocalStorage("isRetailerSwitch", "");
  const router = useRouter();

  const { allData } = useDistributorAllGetData({
    URL: "admin_hub/profile/user-profile/",
  });

  return (
    <>
      <div className="w-full h-[60px] flex">
        <Link
          href={"/distributor-dashboard"}
          className="w-[120px] relative border-r border-grayBorder p-3 m-auto cursor-pointer"
        >
          <Image
            src={logo}
            width={200}
            height={200}
            alt=""
            className=" object-contain max-w-full max-h-full"
          />
        </Link>
        <div className="flex-1 flex justify-between items-center h-full p-3 lg:px-5 ">
          {/* ---- user info ---- */}
          <div className="hidden lg:block">
            <h1 className="font-bold uppercase text-textColor">
              {(allData as AllDataType)?.pu_name}
            </h1>
            <p className="text-font12 capitalize text-start text-textColor">
              {(allData as AllDataType)?.partner_category +
                " " +
                `(${(allData as AllDataType)?.pud_unique_id})`}
            </p>
          </div>
          {/* ---- buttons ---- */}
          <div className=" flex justify-start items-center gap-2 *:shrink-0">
            {/* ----wallet---- */}
            <WalletComponent
              walletData={(allData as AllDataType)?.wallet_data ?? undefined}
            />

            {/* ---- back to admin button ---- */}

            {isSessionBypass && (
              <a
                type="button"
                className="btn-red capitalize rounded-xs"
                // className="cursor-pointer flex justify-center items-center border border-grayBorder h-[40px] w-[40px] rounded-xs shadow-lg drop-shadow-lg"
                onClick={async () => {
                  localStorage.removeItem("isSessionBypass");
                  await handleBackToAdmin();
                  router.push("/");
                }}
              >
                {/* <Image src={SwitchImage} alt="" /> */}
                back to admin
              </a>
            )}
            {isRetailerSwitch && (
              <a
                type="button"
                className="cursor-pointer flex justify-center items-center border border-grayBorder h-[40px] w-[40px] rounded-xs shadow-lg drop-shadow-lg"
                onClick={async () => {
                  localStorage.removeItem("isRetailerSwitch");
                  await handleBackToRetailer();
                  router.push("/retailer-dashboard");
                }}
              >
                back to retailer
                {/* <Image src={SwitchImage} alt="" /> */}
              </a>
            )}

            <DistributorAvatar />
          </div>
        </div>
      </div>
    </>
  );
};

export default DistributorHeader;
