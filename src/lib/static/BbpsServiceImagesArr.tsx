"use client";
import Image from "next/image";
import mobileT from "@/images/bbps_service_images/Mobile.svg";
import electricity from "@/images/bbps_service_images/electricity.svg";
import fasttag from "@/images/bbps_service_images/fasttag.svg";
import creditCard from "@/images/bbps_service_images/CreditCard.svg";
import pipeGas from "@/images/bbps_service_images/PipeGas.svg";
import defult from "@/images/bbps_service_images/defult.svg";
import { FaHospital, FaUserGraduate } from "react-icons/fa6";
import { PiTelevisionSimpleFill } from "react-icons/pi";
import { IoWater } from "react-icons/io5";
import municipalTaxes from "@/images/bbps_service_images/MunicipalTaxes.svg";
import loan from "@/images/bbps_service_images/Loan.svg";
import housingSociety from "@/images/bbps_service_images/HousingSociety.svg";
import donation from "@/images/bbps_service_images/Donation.svg";
import landline from "@/images/bbps_service_images/landline.svg";
import municipalServices from "@/images/bbps_service_images/MunicipalServices.svg";
import lpgGas from "@/images/bbps_service_images/LpgGas.svg";
import prePaidMeter from "@/images/bbps_service_images/PrepaidMeter.svg";
import hospital from "@/images/bbps_service_images/Hospital.svg";
import broadband from "@/images/bbps_service_images/BroadBand.svg";
import insurance from "@/images/bbps_service_images/insurance.svg";
import recurringDeposit from "@/images/bbps_service_images/recurringdeposit.svg";
import nationalPensionSystem from "@/images/bbps_service_images/NationalPensionSystem.svg";
import rental from "@/images/bbps_service_images/Rental.svg";
import subscription from "@/images/bbps_service_images/Subscription.svg";
import ncmcRecharge from "@/images/bbps_service_images/NCMCrecharge.svg";
import clubsAndAssosiations from "@/images/bbps_service_images/ClubAsso.svg";

export const BbpsServiceImagesArr = (ServiceId: string) => {
  switch (ServiceId) {
    // hospital And Pathology
    case "46":
      return <FaHospital size={30} className="text-darkBlue" />;
    // education Fees
    case "47":
      return <FaUserGraduate size={30} className="text-darkBlue" />;
    // DTH
    case "48":
      return <PiTelevisionSimpleFill size={30} className="text-darkBlue" />;
    // Electricity
    case "49":
      return (
        <Image
          src={electricity}
          alt="switch"
          width={30}
          height={30}
          className="size-[30px]"
        />
      );
    // Water
    case "50":
      return <IoWater size={30} className="text-darkBlue" />;
    // Mobile Prepaid
    case "51":
      return (
        <Image
          src={mobileT}
          alt="switch"
          width={100}
          height={100}
          className="size-[30px]"
        />
      );
    // Municipal Taxes
    case "52":
      return (
        <Image
          src={municipalTaxes}
          alt="switch"
          width={30}
          height={30}
          className="size-[30px]"
        />
      );
    // Loan Repayment
    case "53":
      return (
        <Image
          src={loan}
          alt="switch"
          width={30}
          height={30}
          className="size-[30px]"
        />
      );
    // Housing Society
    case "54":
      return (
        <Image
          src={housingSociety}
          alt="switch"
          width={30}
          height={30}
          className="size-[30px]"
        />
      );
    // Mobile Postpaid
    case "55":
      return (
        <Image
          src={mobileT}
          alt="switch"
          width={30}
          height={30}
          className="size-[30px]"
        />
      );
    // Donation
    case "56":
      return (
        <Image
          src={donation}
          alt="switch"
          width={30}
          height={30}
          className="size-[30px]"
        />
      );
    // Landline Postpaid
    case "57":
      return (
        <Image
          src={landline}
          alt="switch"
          width={30}
          height={30}
          className="size-[30px]"
        />
      );
    // Pipe Gas
    case "58":
      return (
        <Image
          src={pipeGas}
          alt="switch"
          width={30}
          height={30}
          className="size-[30px]"
        />
      );
    // Municipal Services
    case "59":
      return (
        <Image
          src={municipalServices}
          alt="switch"
          width={30}
          height={30}
          className="size-[30px]"
        />
      );
    // Cable TV
    case "60":
      return <PiTelevisionSimpleFill size={30} className="text-darkBlue" />;
    // Credit Card
    case "61":
      return (
        <Image
          src={creditCard}
          alt="switch"
          width={30}
          height={30}
          className="size-[30px]"
        />
      );
    // Lpg Gas
    case "62":
      return (
        <Image
          src={lpgGas}
          alt="switch"
          width={30}
          height={30}
          className="size-[30px]"
        />
      );
    // PrePaid Meter
    case "63":
      return (
        <Image
          src={prePaidMeter}
          alt="switch"
          width={30}
          height={30}
          className="size-[30px]"
        />
      );
    // Hospital
    case "64":
      return (
        <Image
          src={hospital}
          alt="switch"
          width={30}
          height={30}
          className="size-[30px]"
        />
      );
    // Boardband postpaid
    case "65":
      return (
        <Image
          src={broadband}
          alt="switch"
          width={30}
          height={30}
          className="size-[30px]"
        />
      );
    // insurance
    case "66":
      return (
        <Image
          src={insurance}
          alt="switch"
          width={30}
          height={30}
          className="size-[30px]"
        />
      );
    // Recurring Deposit
    case "67":
      return (
        <Image
          src={recurringDeposit}
          alt="switch"
          width={30}
          height={30}
          className="size-[30px]"
        />
      );
    // National Pension System
    case "68":
      return (
        <Image
          src={nationalPensionSystem}
          alt="switch"
          width={30}
          height={30}
          className="size-[30px]"
        />
      );
    // Rental
    case "69":
      return (
        <Image
          src={rental}
          alt="switch"
          width={30}
          height={30}
          className="size-[30px]"
        />
      );
    // Subscription
    case "70":
      return (
        <Image
          src={subscription}
          alt="switch"
          width={30}
          height={30}
          className="size-[30px]"
        />
      );
    // NCMC Recharge
    case "71":
      return (
        <Image
          src={ncmcRecharge}
          alt="switch"
          width={30}
          height={30}
          className="size-[30px]"
        />
      );
    // Fastag
    case "72":
      return (
        <Image
          src={fasttag}
          alt="switch"
          width={30}
          height={30}
          className="size-[30px]"
        />
      );
    //  Clubs And Assosiations
    case "73":
      return (
        <Image
          src={clubsAndAssosiations}
          alt="switch"
          width={30}
          height={30}
          className="size-[30px]"
        />
      );
    // Default image
    default:
      return (
        <Image
          src={defult}
          alt="switch"
          width={30}
          height={30}
          className="size-[30px]"
        />
      );
  }
};

//
// case "10":
//   return (
//     <Image
//       src={mobileT}
//       alt="switch"
//       width={100}
//       height={100}
//       className="size-[30px]"
//     />
//   );
// case "4":
//   return (
//     <Image
//       src={electricity}
//       alt="switch"
//       width={30}
//       height={30}
//       className="size-[30px]"
//     />
//   );
// case "72":
//   return (
//     <Image
//       src={fasttag}
//       alt="switch"
//       width={30}
//       height={30}
//       className="size-[30px]"
//     />
//   );
// case "61":
//   return (
//     <Image
//       src={creditCard}
//       alt="switch"
//       width={30}
//       height={30}
//       className="size-[30px]"
//     />
//   );
// case "58":
//   return (
//     <Image
//       src={pipeGas}
//       alt="switch"
//       width={30}
//       height={30}
//       className="size-[30px]"
//     />
//   );
