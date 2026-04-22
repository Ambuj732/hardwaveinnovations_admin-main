"use client";
import React, { useRef, useState } from "react";
import { IoEyeSharp } from "react-icons/io5";
import { PiDotsThreeOutlineVerticalFill, PiTrashFill } from "react-icons/pi";
import { RiEdit2Fill } from "react-icons/ri";
import useOnClickOutside from "use-onclickoutside";

interface ActionProps {
  ThreeDot?: boolean;
  onView?: boolean;
  onDelete?: boolean;
  onEdit?: boolean;
  setDeleteBtn?: () => void;
  ClickEdit?: () => void;
  OnEditClick?: () => void;
  ClickOverview?: () => void;
  handelViewClick?: () => void;
  ExtraValue?: string;
  handelUpdateValue?: string;
}
const ActionButton = ({
  ThreeDot,
  onDelete,
  onEdit,
  setDeleteBtn,
  ClickEdit,
  onView,
  ClickOverview,
  handelViewClick,
  ExtraValue,
  OnEditClick,
  handelUpdateValue,
}: ActionProps) => {
  const [dottedToggle, setDottedToggle] = useState(false);

  const ref = useRef<HTMLDivElement>(null);

  useOnClickOutside(ref as React.RefObject<HTMLElement>, () => {
    setDottedToggle(false);
  });
  return (
    <div className="flex items-center justify-end">
      {onDelete && (
        <div
          className="me-1 border-e border-lineColor pe-2 cursor-pointer"
          onClick={setDeleteBtn}
        >
          <PiTrashFill className="size-5 text-redColor" />
        </div>
      )}
      {onEdit && (
        <div className="cursor-pointer ps-1" onClick={ClickEdit}>
          <RiEdit2Fill className="size-5 text-redColor" />
        </div>
      )}
      {onView && (
        <div className="cursor-pointer mx-3" onClick={ClickOverview}>
          <IoEyeSharp className="size-5 text-redColor" />
        </div>
      )}
      {ThreeDot && (
        <div
          ref={ref}
          className=" border-s border-lineColor ps-2 cursor-pointer relative"
          onClick={() => setDottedToggle(!dottedToggle)}
        >
          <PiDotsThreeOutlineVerticalFill className="size-5 text-redColor" />
          {dottedToggle && (
            <div className="absolute min-w-[120px] border border-lineColor shadow-lg z-[4] bg-white right-0 top-[25px]">
              <ul>
                {handelViewClick && (
                  <li
                    onClick={handelViewClick}
                    className="border-b border-lineColor w-full text-textColor text-font15 px-2 py-[5px] capitalize hover:bg-grayColor"
                  >
                    {ExtraValue}
                  </li>
                )}
                <li onClick={OnEditClick} className="border-b border-lineColor w-full text-textColor text-font15 px-2 py-[5px] capitalize hover:bg-grayColor">
                  {handelUpdateValue ? handelUpdateValue : "Edit"}
                </li>
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ActionButton;
