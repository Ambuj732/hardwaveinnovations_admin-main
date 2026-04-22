"use client";
import bbpsmenulogoblue from "@/img/bbpsmenulogoblue.svg";
import Image from "next/image";
import { BsCashCoin, BsFillCreditCardFill } from "react-icons/bs";
import { FaHandsHoldingCircle, FaIdCard } from "react-icons/fa6";
import { MdElectricBolt, MdMiscellaneousServices } from "react-icons/md";
import { PiCoinsFill } from "react-icons/pi";
import { RiMoneyRupeeCircleFill } from "react-icons/ri";
import { RxIdCard } from "react-icons/rx";
import { TbDeviceMobileCharging, TbMatchstick } from "react-icons/tb";

export const ReportsServiceImagesArr = (ServiceId: string) => {
  switch (ServiceId) {
    // aeps
    case "80":
      return <PiCoinsFill className="text-redColor" size={30} />;
    // Pan Verify Digitap
    case "79":
      return <RxIdCard size={30} className="text-redColor" />;
    // Aadhaar Verify Digitap
    case "78":
      return <FaIdCard size={30} className="text-redColor" />;
    // PAYOUT
    case "77":
      return <BsFillCreditCardFill className="text-redColor" size={30} />;
    // CashFree PG
    case "74":
      return <BsCashCoin className="text-redColor" size={30} />;
    // BBPS
    case "45":
      return (
        <Image
          src={bbpsmenulogoblue}
          alt="icon"
          width={100}
          height={100}
          sizes="18px"
          className="size-[30px] "
        />
      );
    // RECHARGE
    case "11":
      return <TbDeviceMobileCharging size={30} className="text-redColor" />;
    // LIC pay
    case "10":
      return <FaHandsHoldingCircle size={30} className="text-redColor" />;
    //  GAS
    case "9":
      return <TbMatchstick size={30} className="text-redColor" />;
    //  ELECTRICITY
    case "8":
      return <MdElectricBolt size={30} className="text-redColor" />;
    //  DMT 3
    case "6":
      return <RiMoneyRupeeCircleFill size={30} className="text-redColor" />;
    //  DMT 2
    case "4":
      return <RiMoneyRupeeCircleFill size={30} className="text-redColor" />;

    //  DMT 1
    case "2":
      return <RiMoneyRupeeCircleFill size={30} className="text-redColor" />;

    default:
      return <MdMiscellaneousServices size={30} className="text-redColor" />;
  }
};
