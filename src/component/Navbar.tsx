"use client";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import React, { useRef, useState } from "react";
import useOnClickOutside from "use-onclickoutside";
import { adminMenu } from "@/app/(admin)/NavbarList";

const Navbar = () => {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useOnClickOutside(ref as React.RefObject<HTMLElement>, () => {
    setOpenMenu(null);
  });

  return (
    <div className="w-full bg-textColor py-[6px] hidden md:block">
      <ul className="w-full flex items-center">
        {adminMenu.map((menu) => (
          <li
            className="relative"
            key={menu.label}
            onMouseEnter={() =>
              menu.submenus.length > 0 && setOpenMenu(menu.label)
            }
            onMouseLeave={() => menu.submenus.length > 0 && setOpenMenu(null)}
          >
            <div className="relative">
              <span
                onClick={() => {
                  if (menu.path && menu.submenus.length === 0) {
                    router.push(menu.path as string);
                  }
                }}
                // href={menu.path}
                className={`text-white text-font14 font-normal capitalize py-[8px] px-4 hover:bg-redColor cursor-pointer ${
                  pathname.startsWith(menu.path) ? "bg-redColor" : ""
                }`}
              >
                {menu.label.replace(/-/g, " ")}
              </span>
            </div>
            {/* ========submenu ========*/}
            {menu.submenus.length > 0 && openMenu === menu.label && (
              <div
                className="absolute top-[30px] min-w-[170px] border border-lineColor shadow-lg left-0 bg-white z-50"
                ref={ref}
              >
                <ul>
                  {menu.submenus.map((submenu) => (
                    <li className="w-full" key={submenu.label}>
                      <Link
                        href={submenu.path}
                        className={`text-font14 font-medium capitalize flex w-full px-2 py-[7px] hover:text-redColor hover:bg-lineColor/40 ${
                          pathname === submenu.path
                            ? "bg-lineColor/40 text-redColor"
                            : "text-textColor"
                        }`}
                      >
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
  );
};

export default Navbar;
