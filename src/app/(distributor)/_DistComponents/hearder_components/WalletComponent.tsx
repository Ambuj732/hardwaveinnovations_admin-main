import { FaCaretDown, FaWallet } from "react-icons/fa6";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
import { DistributorContext } from "@/context/DistributorContext";
import { ToFixedTwo } from "@/lib/utils";

interface WalletComponentProps {
  walletData?: {
    main_wallet?: number;
    commission_wallet?: number;
    total_amount?: number;
  };
}

const WalletComponent = ({ walletData }: WalletComponentProps) => {
  const router = useRouter();
  const { setSelectedTab } = DistributorContext();

  const walletItems = [
    {
      label: "Main Balance",
      balance: walletData?.main_wallet || 0,
      route: "/distributor-wallet",
    },
    {
      label: "Commission",
      balance: walletData?.commission_wallet || 0,
      route: "/distributor-wallet",
    },
  ];

  const handleItemClick = (route: string) => {
    router.push(route);
  };

  const DropdownItem = ({
    label,
    balance,
    route,
  }: {
    label: string;
    balance?: number;
    route?: string;
  }) => {
    const DistributorKeys = (() => {
      switch (label) {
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
        className={`flex justify-start items-center gap-2 border-b border-grayBorder ${
          route ? "cursor-pointer" : "cursor-default"
        }`}
        onClick={
          route
            ? () => {
                setSelectedTab(DistributorKeys);
                handleItemClick(route);
              }
            : () => {}
        }
      >
        <div className="flex justify-start flex-col px-2 py-1 *:text-textColor">
          <h1 className="font-bold text-font14">{label}</h1>
          {balance !== undefined ? (
            <p className="font-medium text-font12">
              Balance: ₹{ToFixedTwo(balance)}
            </p>
          ) : undefined}
        </div>
      </div>
    );
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <div className="flex justify-start items-center gap-2 bg-white border rounded-xs shadow-md border-grayBorder cursor-pointer p-1 w-fit relative h-[40px]">
          <div className="size-[28px] bg-redColor flex justify-center items-center rounded-xs overflow-hidden">
            <FaWallet className="text-white text-font16" />
          </div>
          <div className="flex justify-start items-center gap-2 lg:px-2">
            <h2 className="font-bold text-font16">
              ₹{ToFixedTwo(walletData?.total_amount) || 0}
            </h2>
            <FaCaretDown className="text-redColor text-font16" />
          </div>
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="rounded-xs w-full border border-grayBorder shadow-lg p-0">
        {walletItems.map((item) => (
          <DropdownItem
            key={item.label}
            label={item.label}
            balance={item.balance}
            route={item.route}
          />
        ))}
      </DropdownMenuContent>
      {/* )} */}
    </DropdownMenu>
  );
};

export default WalletComponent;
