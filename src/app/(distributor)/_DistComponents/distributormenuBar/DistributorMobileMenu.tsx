import { IoCloseOutline } from "react-icons/io5";
import { MenuWrapper } from "./MenuWrapper";
import { DistributorNavbar } from "./DistributorStaticMenu";
import { PiChartPieSliceFill } from "react-icons/pi";

interface MobileMenuType {
  toggle: boolean;
  handleClose: () => void;
}

const DistributorMobileMenu = ({ toggle, handleClose }: MobileMenuType) => {
  //   ?.sort((a: MenuItem, b: MenuItem) => {
  //     return Number(a?.is_pinned) - Number(b?.is_pinned);
  //   })
  //   ?.reverse();

  return (
    <div
      className={` ${
        !toggle ? "-translate-x-full" : "translate-x-0"
      } transition-all duration-300 fixed inset-0 bg-black/50 z-[13]`}
    >
      <div className="h-full w-[300px] bg-white">
        <div className="flex justify-end items-center px-2 py-3 ">
          <div>
            <IoCloseOutline
              onClick={handleClose}
              className=" text-font20 cursor-pointer"
            />
          </div>
        </div>
        <div className=" h-[calc(100%-65px)]  overflow-hidden">
          <div className="h-full overflow-y-auto p-3 space-y-3">
            {DistributorNavbar?.map((menu) => {
              return (
                <MenuWrapper
                  key={menu.id}
                  icon={menu.icon}
                  menu={menu?.label ?? ""}
                  url={menu.url}
                  handleClose={handleClose}
                />
              );
            })}
            <MenuWrapper
              icon={
                <PiChartPieSliceFill className="text-redColor text-[18px]" />
              }
              menu="reports"
              url="/distributor-reports"
              handleClose={handleClose}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
export default DistributorMobileMenu;
