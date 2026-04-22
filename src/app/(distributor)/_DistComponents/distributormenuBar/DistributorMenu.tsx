"use client";
import React, { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";
import { PiChartPieSliceFill, PiCirclesThreePlusFill } from "react-icons/pi";
import { DistributorNavbar } from "./DistributorStaticMenu";
import DistributorMobileMenu from "./DistributorMobileMenu";
import { DistributorContext } from "@/context/DistributorContext";

interface IconWrapperType {
  value: string;
  url?: string;
  children: React.ReactNode;
  folderName?: string;
}

export interface MenuItem {
  id: number;
  icon: React.ReactNode;
  url: string;
  menu?: string;
  label?: string;
  sp_id?: number;
  icon2?: React.ReactNode;
  is_access?: boolean;
  is_pinned?: boolean;
}

const DistributorMenu = () => {
  const [MobileMenuToggle, setMobileMenuToggle] = useState<boolean>(false);
  const [isScrolledLeft, setIsScrolledLeft] = useState<boolean>(true);
  const [isScrolledRight, setIsScrolledRight] = useState<boolean>(true);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // scroll menu left and right
  useEffect(() => {
    const handleScroll = () => {
      const container = scrollContainerRef.current;
      if (container) {
        setIsScrolledLeft(container.scrollLeft === 0);
        setIsScrolledRight(
          container.scrollLeft + container.clientWidth >= container.scrollWidth
        );
      }
    };

    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener("scroll", handleScroll);
      handleScroll(); // Initial check
    }

    return () => {
      if (container) {
        container.removeEventListener("scroll", handleScroll);
      }
    };
  }, []);

  return (
    <div className="h-[48px] bg-textColor flex">
      <div
        className="flex lg:hidden justify-center items-center cursor-pointer max-h-[48px]"
        onClick={() => {
          setMobileMenuToggle(!MobileMenuToggle);
        }}
      >
        <IconWrapper value="">
          <div className="flex justify-center items-center h-[48px] w-[48px]  bg-textColor rounded-md">
            <PiCirclesThreePlusFill className="text-white text-font26" />
          </div>
        </IconWrapper>
      </div>

      {/* ---------mobile screen menu || sidebar menu------- */}
      <DistributorMobileMenu
        toggle={MobileMenuToggle}
        handleClose={() => setMobileMenuToggle(!MobileMenuToggle)}
      />

      {/* ---------large screen menu------- */}
      <div
        className={`hidden md:flex flex-1 justify-between items-center overflow-hidden`}
      >
        <div
          className="w-full flex justify-start items-center  overflow-x-auto scrollbarRemove  relative gap-1 ml-1"
          ref={scrollContainerRef}
        >
          {!isScrolledLeft && (
            <div
              className="sticky left-0 bg-white p-2 flex justify-center items-center shadow-md rounded-full cursor-pointer z-10"
              onClick={() =>
                scrollContainerRef.current?.scrollBy({
                  left: -200,
                  behavior: "smooth",
                })
              }
            >
              <FaAngleLeft className="iconClass" />
            </div>
          )}

          {DistributorNavbar?.map((menu) => {
            return (
              <IconWrapper
                key={menu.id ?? menu.url} // use a unique identifier
                value={menu.label ?? ""}
                url={menu.url}
                folderName={menu?.folderName}
              >
                {menu?.icon}
              </IconWrapper>
            );
          })}

          {!isScrolledRight && (
            <div
              className="sticky menu-item -right-4 bg-white p-2 flex justify-center items-center shadow-md rounded-full cursor-pointer z-10"
              onClick={() =>
                scrollContainerRef.current?.scrollBy({
                  left: 200,
                  behavior: "smooth",
                })
              }
            >
              <FaAngleRight className="iconClass" />
            </div>
          )}
        </div>

        <IconWrapper value={"reports"} url={"/distributor-reports"}>
          <PiChartPieSliceFill className="text-redColor text-[18px]" />
        </IconWrapper>
      </div>
    </div>
  );
};

export default DistributorMenu;

const IconWrapper = ({ children, value, url, folderName }: IconWrapperType) => {
  const router = useRouter();
  const pathname = usePathname();
  const { setDistributorWalletChange } = DistributorContext();

  return (
    <div
      className={`flex justify-start items-center gap-1 hover:bg-redColor hover:text-white group ${
        pathname === url || pathname.split("/")[1] === folderName
          ? "bg-redColor text-white"
          : "bg-textColor text-redColor"
      }  shadow-md cursor-pointer w-fit shrink-0 h-[48px]`}
      onClick={() => {
        if (url) {
          if (url === pathname) {
            setDistributorWalletChange(new Date()?.toString());
            router.refresh();
          } else {
            router.push(url);
          }
        }
      }}
    >
      <div
        className={`flex justify-center items-center overflow-hidden h-[36px] w-[36px] group-hover:bg-redColor group-hover:*:text-white  ${
          pathname === url || pathname.split("/")[1] === folderName
            ? "bg-redColor *:text-white rounded-md"
            : "text-redColor"
        }`}
      >
        {children}
      </div>
      {value && (
        <h2 className="font-bold text-font14 mr-2 whitespace-nowrap text-white capitalize">
          {value}
        </h2>
      )}
    </div>
  );
};
