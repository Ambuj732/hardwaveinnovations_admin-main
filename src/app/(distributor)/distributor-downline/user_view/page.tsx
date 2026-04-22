"use client";
import React from "react";
import DistributorProfileComponent from "./DistributorProfileComponent";
import DistributorMaincontent from "../../_DistComponents/distributorlayouts/MainPage.tsx/DistributorMaincontent";
import DistributorPageHeader from "../../_DistComponents/distributorlayouts/MainPage.tsx/DistributorPageHeader";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { RiArrowGoBackLine } from "react-icons/ri";
import { useRouter } from "next/navigation";

const UserViewPage = () => {
  const router = useRouter();
  // const [SelectedMenu, setSelectedMenu] = useState("profile");
  const SelectedMenu = "profile";

  const TabsComponent = () => {
    switch (SelectedMenu) {
      case "profile":
        return <DistributorProfileComponent />;

      //   case "statistics":
      //     return <DistributorStatistics />;

      //   case "service":
      //     return (
      //       <DistributorServiceCharges1 setPartnerTabValue={setSelectedMenu} />
      //     );

      //   case "setting":
      //     return <DistributorSettings />;

      default:
        break;
    }
  };

  return (
    <>
      <DistributorMaincontent>
        <DistributorPageHeader
          largeTitle="View Downline"
          smallTitle={["Distributor", "Downline View"]}
          backChildren={
            <>
              <div className="md:block hidden">
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger className="w-[30px] h-[30px] truncate flex items-center justify-center">
                      <div
                        className=" relative shadow-md  cursor-pointer"
                        onClick={() => {
                          router.back();
                        }}
                      >
                        <RiArrowGoBackLine className="text-redColor text-font28 p-[5px] border border-grayBorder rounded-xs" />
                      </div>
                    </TooltipTrigger>
                    <TooltipContent className="max-w-[300px] whitespace-normal text-textColor bg-white border border-grayBorder">
                      <p>{"Back"}</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            </>
          }
        ></DistributorPageHeader>
        <TabsComponent />
      </DistributorMaincontent>
    </>
  );
};

export default UserViewPage;
