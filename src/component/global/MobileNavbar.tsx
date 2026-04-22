"use client";
import { AiOutlineCloseCircle } from "react-icons/ai";
import { adminMenu } from "@/app/(admin)/NavbarList";
import smallLogo from "@/img/logo.svg";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useRef, useState } from "react";
import { GoDotFill } from "react-icons/go";
import useOnClickOutside from "use-onclickoutside";
interface Props {
  mobileDrp: boolean;
  setMobileDrp: React.Dispatch<React.SetStateAction<boolean>>;
}
const MobileNavbar = ({ mobileDrp, setMobileDrp }: Props) => {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useOnClickOutside(ref as React.RefObject<HTMLElement>, () => {
    setOpenMenu(null);
  });
  return (
    <>
      {mobileDrp && (
        <div className=" overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-textColor/60 transition-opacity duration-700 ">
          <div className="max-w-[300px] w-full bg-white border-s border-lineColor fixed h-full top-0 right-0 bottom-0">
            <div className="bg-lineColor/50 border-b border-lineColor px-4 py-2">
              <div className="flex items-center justify-between">
                <Image
                  src={smallLogo}
                  width={0}
                  height={0}
                  alt=""
                  className="w-[120px]"
                />
                <AiOutlineCloseCircle
                  className="text-redColor size-5 cursor-pointer"
                  onClick={() => setMobileDrp(false)}
                />
              </div>
            </div>
            <div className="h-[calc(100%-65px)] overflow-hidden w-full">
              <div className="w-full h-full overflow-auto">
                <ul className="w-full  px-1">
                  {adminMenu.map((menu) => (
                    <li
                      className="relative "
                      key={menu.label}
                      onClick={() =>
                        menu.submenus.length > 0 && setOpenMenu(menu.label)
                      }
                      // onMouseEnter={() =>
                      //   menu.submenus.length > 0 && setOpenMenu(menu.label)
                      // }
                      // onMouseLeave={() =>
                      //   menu.submenus.length > 0 && setOpenMenu(null)
                      // }
                    >
                      <div className="relative">
                        <span
                          onClick={() => {
                            if (menu.path && menu.submenus.length === 0) {
                              setMobileDrp(false);
                              router.push(menu.path as string);
                            } else if (menu.submenus.length > 0) {
                              setOpenMenu(menu.label);
                            }
                          }}
                          // href={menu.path}
                          className={`text-textColor text-font14 font-medium  capitalize w-full flex py-[8px] px-4  hover:bg-redColor hover:text-white cursor-pointer ${
                            pathname.startsWith(menu.path)
                              ? "bg-redColor text-white"
                              : "text-textColor"
                          }`}
                        >
                          {menu.label.replace(/-/g, " ")}
                        </span>
                      </div>
                      {/* ========submenu ========*/}
                      {menu.submenus.length > 0 && openMenu === menu.label && (
                        <div className=" border border-lineColor shadow-lg">
                          <ul>
                            {menu.submenus.map((submenu) => (
                              <li className="w-full" key={submenu.label}>
                                <Link
                                  href={submenu.path}
                                  onClick={() => setMobileDrp(false)}
                                  className={`text-font14 font-medium capitalize flex items-center gap-x-[6px] w-full px-2 py-[7px] hover:text-redColor hover:bg-lineColor/40 ${
                                    pathname === submenu.path
                                      ? " text-redColor"
                                      : "text-textColor"
                                  }`}
                                >
                                  <GoDotFill className="size-3" />
                                  {submenu.label.replace(/-/g, " ")}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MobileNavbar;
