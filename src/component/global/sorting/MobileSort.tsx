"use client";
import { AiOutlineCloseCircle } from "react-icons/ai";
import { IoAddSharp } from "react-icons/io5";

interface Props {
  drpmobile: boolean;
  setDrpmobile: React.Dispatch<React.SetStateAction<boolean>>;
}

const MobileSort = ({ drpmobile, setDrpmobile }: Props) => {
  return (
    <>
      {drpmobile && (
        <div className=" overflow-y-auto overflow-x-hidden fixed top-0 left-0-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-darkblue/75 transition-opacity duration-700 ">
          <div className="max-w-[300px] w-full bg-white border-s border-grayBorder fixed h-full top-0 left-0 bottom-0">
            <div className="bg-darkblue px-4 py-2">
              <div className="flex items-center justify-between">
                <p className="text-white text-font15 font-normal">Filter</p>
                <AiOutlineCloseCircle
                  className="text-white size-5 cursor-pointer"
                  onClick={() => setDrpmobile(false)}
                />
              </div>
            </div>
            <div className="w-full p-3">
              <div className="border border-grayBorder w-full">
                <div className="bg-TableHover px-3 py-1">
                  <div className="flex items-center justify-between w-full">
                    <button
                      type="button"
                      className="bg-white w-[25px] h-[25px] flex items-center justify-center"
                    >
                      <IoAddSharp className="size-4 text-darkblue" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MobileSort;
