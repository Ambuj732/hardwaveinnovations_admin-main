"use client";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import React, { useRef, useState } from "react";
import useOnClickOutside from "use-onclickoutside";
import { adminMenu } from "@/app/(admin)/NavbarList";

const Navbar = () => {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });
  const submenuRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useOnClickOutside(submenuRef as React.RefObject<HTMLElement>, () => {
    setOpenMenu(null);
  });

  const handleMouseEnter = (
    e: React.MouseEvent<HTMLSpanElement>,
    label: string
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMenuPosition({ top: rect.bottom + window.scrollY, left: rect.left });
    setOpenMenu(label);
  };

  return (
    <div className="w-full bg-textColor  hidden md:block relative z-50">
      <ul className="w-full flex items-center overflow-x-auto  py-[6px] overflow-y-hidden whitespace-nowrap relative ">
        {adminMenu.map((menu) => (
          <li className="relative" key={menu.label}>
            <div className="relative">
              <span
                onClick={() => {
                  if (menu.path && menu.submenus.length === 0) {
                    router.push(menu.path as string);
                  }
                }}
                onMouseEnter={(e) =>
                  menu.submenus.length > 0 && handleMouseEnter(e, menu.label)
                }
                onMouseLeave={() =>
                  menu.submenus.length === 0 && setOpenMenu(null)
                }
                className={`text-white text-font14 font-normal capitalize py-[8px] px-4 hover:bg-redColor cursor-pointer ${
                  pathname.startsWith(menu.path) ? "bg-redColor" : ""
                }`}
              >
                {menu.label.replace(/-/g, " ")}
              </span>
            </div>
          </li>
        ))}
      </ul>

      {/* ========== Submenu rendered OUTSIDE ========== */}
      {openMenu && (
        <div
          className="absolute min-w-[150px] border border-lineColor shadow-lg bg-white !top-[37px]"
          style={{ top: menuPosition.top, left: menuPosition.left }}
          ref={submenuRef}
          onMouseLeave={() => setOpenMenu(null)}
        >
          <ul>
            {adminMenu
              .find((menu) => menu.label === openMenu)
              ?.submenus.map((submenu) => (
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
    </div>
  );
};

export default Navbar;
