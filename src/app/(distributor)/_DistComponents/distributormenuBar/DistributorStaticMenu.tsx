import { FaRupeeSign, FaWallet } from "react-icons/fa";
import { PiUsersFourFill } from "react-icons/pi";
import { RiDashboardHorizontalFill } from "react-icons/ri";
import { GiMoneyStack } from "react-icons/gi";

export const DistributorNavbar = [
  {
    id: 1,
    label: "dashboard",
    url: "/distributor-dashboard",
    icon: <RiDashboardHorizontalFill className="text-redColor text-font18" />,
    folderName: "dashboard",
  },

  {
    id: 2,
    label: "downline",
    icon: <PiUsersFourFill className="text-redColor text-font18" />,
    url: "/distributor-downline",
    folderName: "distributor-downline",
  },
  {
    id: 3,
    label: "fund request",
    icon: <GiMoneyStack className="text-redColor text-font18" />,
    url: "/distributor-fundrequest",
    folderName: "distributor-fundrequest",
  },
  {
    id: 4,
    label: "top up",
    icon: <FaWallet className="text-redColor text-font18" />,
    url: "/distributor-topup",
    folderName: "distributor-topup",
  },
  {
    id: 5,
    label: "balance request",
    icon: <FaRupeeSign className="text-redColor text-fo nt18" />,
    url: "/distributor-balanceRequest",
    folderName: "distributor-balanceRequest",
  },
];
