"use client";
import { AiOutlineCloseCircle } from "react-icons/ai";
interface Props {
  DrawerToggle: boolean;
  handleDrawerClose: () => void;
  children: React.ReactNode;
}
const FilterDrawer = ({ DrawerToggle, handleDrawerClose, children }: Props) => {
  return (
    <>
      <div
        className={` ${
          !DrawerToggle ? "hidden" : "block "
        } overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-textColor/60 transition-opacity duration-700 `}
      >
        <div className="max-w-[300px] w-full bg-white border-s border-lineColor fixed h-full top-0 right-0 bottom-0">
          <div className="bg-lineColor px-4 py-2">
            <div className="flex items-center justify-between">
              <p className="text-textColor text-font15 font-medium">
                Filter Options
              </p>
              <AiOutlineCloseCircle
                className="text-redColor size-5 cursor-pointer"
                onClick={handleDrawerClose}
              />
            </div>
          </div>
          <div className="w-full p-3">{children}</div>
        </div>
      </div>
    </>
  );
};

export default FilterDrawer;
