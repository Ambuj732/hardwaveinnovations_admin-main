"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useRef, useState } from "react";
import { MdDesktopMac } from "react-icons/md";
import { PiChartPieSliceFill } from "react-icons/pi";
import useOnClickOutside from "use-onclickoutside";
import dottedImg from "@/img/threeDots.svg";
import NavbarDrawer from "./NavbarDrawer";

const RetailerNavbar = () => {
  const [submenu, setSubmenu] = useState(false);
  const [navDrawer, setNavDrawer] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useOnClickOutside(ref as React.RefObject<HTMLElement>, () => {
    setSubmenu(!submenu);
  });
  return (
    <div className="relative w-full">
      <NavbarDrawer openDrawer={navDrawer} />
      <div className="w-full bg-textColor hidden md:flex relative">
        <div className="relative group">
          <div
            className="relative flex items-center gap-x-3 h-full py-[10px] px-3 group-hover:bg-redColor text-white text-font14 font-normal capitalize cursor-pointer"
            onClick={() => setNavDrawer(!navDrawer)}
          >
            <Image
              src={dottedImg}
              width={0}
              height={0}
              alt=""
              className="w-[30px]"
            />
          </div>
        </div>
        <div className="relative group ">
          <Link
            className="relative flex items-center gap-x-3 h-full py-[10px] px-2 group-hover:bg-redColor text-white text-font14 font-normal capitalize"
            href={"/dashboard"}
          >
            <MdDesktopMac className="text-redColor size-5 group-hover:text-white" />
            Home
          </Link>
        </div>
        <ul className="w-full flex items-center">
          <li className="relative group ">
            <Link
              className="relative flex items-center gap-x-3 h-full py-[10px] px-2 group-hover:bg-redColor text-white text-font14 font-normal capitalize"
              href={"/dashboard"}
            >
              <MdDesktopMac className="text-redColor size-5 group-hover:text-white" />
              Home
            </Link>
          </li>
        </ul>
        <div className="relative group ">
          <Link
            className="relative flex items-center gap-x-3 h-full py-[10px] px-2 group-hover:bg-redColor text-white text-font14 font-normal capitalize"
            href={"/dashboard"}
          >
            <PiChartPieSliceFill className="text-redColor size-5 group-hover:text-white" />
            Reports
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RetailerNavbar;
