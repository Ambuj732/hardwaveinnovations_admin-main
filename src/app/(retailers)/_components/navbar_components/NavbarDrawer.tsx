"use client";
import Image from "next/image";
import React from "react";
import signal from "@/img/signal.png";
import serviceLogo from "@/img/rupee.png";
import Link from "next/link";
interface Props {
  openDrawer: boolean;
}
const NavbarDrawer = ({ openDrawer }: Props) => {
  return (
    <>
      {openDrawer && (
        <div className="border border-lineColor px-3 py-3 shadow-lg w-full absolute top-[42px] left-0 right-0 z-50 bg-white ">
          <div className="grid grid-cols-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-x-3">
            <div className="relative w-full">
              <Link
                href={""}
                className="border border-lineColor p-2 rounded-[3px] flex items-center justify-between mb-3 hover:border-redColor"
              >
                <div className="flex items-center gap-x-1.5">
                  <Image
                    src={serviceLogo}
                    width={0}
                    height={0}
                    alt=""
                    className="w-[20px]"
                  />
                  <p className="text-textColor text-font14 capitalize font-medium">
                    Electricity Bill
                  </p>
                </div>

                <Image
                  src={signal}
                  width={0}
                  height={0}
                  alt=""
                  className="w-[20px]"
                />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default NavbarDrawer;
