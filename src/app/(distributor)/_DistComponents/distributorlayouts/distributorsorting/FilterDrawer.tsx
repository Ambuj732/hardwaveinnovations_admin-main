import React from "react";
import { IoClose } from "react-icons/io5";

const FilterDrawer = ({
  DrawerToggle,
  handleDrawerClose,
  children,
}: {
  DrawerToggle: boolean;
  handleDrawerClose: () => void;
  children: React.ReactNode;
}) => {
  return (
    <>
      <div
        className={` ${
          !DrawerToggle ? "hidden" : "block "
        } fixed right-0 inset-0 bg-[#0C1228]/60 z-[10] transition-all duration-3000 ease-in-out`}
      >
        <div className="divide-y divide-border h-full min-w-[300px] max-w-[400px] bg-white fixed right-0 ">
          <div className=" flex justify-between items-center p-3">
            <p className="text-textColor font-medium text-font16">
              Filter Options
            </p>
            <IoClose
              onClick={handleDrawerClose}
              className="border border-grayBorder cursor-pointer w-5 h-5 bg-redColor text-white flex items-center justify-center"
            />
          </div>
          <div className="space-y-3 p-3">{children}</div>
        </div>
      </div>
    </>
  );
};

export default FilterDrawer;
