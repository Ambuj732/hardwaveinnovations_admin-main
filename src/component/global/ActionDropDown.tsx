"use client";
import React, { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { HiOutlineBars3 } from "react-icons/hi2";

interface ActionDropDownProps {
  className?: string;
  Approve?: boolean;
  Reject?: boolean;
  Reversed?: boolean;
  Edit?: boolean;
  Delete?: boolean;
  viewValue?: string;
  handleApprove?: () => void;
  handleReject?: () => void;
  handleReversed?: () => void;
  handleEdit?: () => void;
  handleDelete?: () => void;
  handelViewClick?: () => void;
  disable?: boolean;
}

const ActionDropDown = ({
  className,
  Approve,
  Reject,
  Reversed,
  Edit,
  Delete,
  viewValue,
  handleApprove,
  handleReject,
  handleReversed,
  handleEdit,
  handleDelete,
  handelViewClick,
  disable,
}: ActionDropDownProps) => {
  const [model, setModel] = useState(false);
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          className="cursor-pointer h-full rounded-0 border-0 outline-none whitespace-nowrap text-font15 text-textColor"
          onClick={() => setModel(!model)}
        >
          <HiOutlineBars3 className={`size-5 text-redColor ${className}`} />
        </DropdownMenuTrigger>
        {!disable && (
          <DropdownMenuContent className="border border-lineColor p-0 !rounded-0  bg-white">
            {/* viewValue */}
            {handelViewClick && (
              <DropdownMenuItem
                className="capitalize text-font13 text-textColor  font-medium border-b border-lineColor cursor-pointer gap-x-4"
                onClick={handelViewClick}
              >
                <p className="text-font14 font-normal text-center mx-auto">
                  {viewValue ? viewValue : "view"}
                </p>
              </DropdownMenuItem>
            )}
            {/* Approve */}
            {Approve && (
              <DropdownMenuItem
                className="capitalize text-font13 text-textColor  font-medium border-b border-lineColor cursor-pointer gap-x-4"
                onClick={handleApprove}
              >
                <p className="text-font14 font-normal text-center mx-auto">
                  Approve
                </p>
              </DropdownMenuItem>
            )}
            {/* Reject  */}
            {Reject && (
              <DropdownMenuItem
                className="capitalize text-font13 text-textColor  font-medium border-b border-lineColor cursor-pointer gap-x-4"
                onClick={handleReject}
              >
                <p className="text-font14 font-normal text-center mx-auto">
                  Reject
                </p>
              </DropdownMenuItem>
            )}
            {/* Reversed */}
            {Reversed && (
              <DropdownMenuItem
                className="capitalize text-font13 text-textColor  font-medium border-b border-lineColor cursor-pointer gap-x-4"
                onClick={handleReversed}
              >
                <p className="text-font14 font-normal text-center mx-auto">
                  Reversed
                </p>
              </DropdownMenuItem>
            )}
            {/* Edit */}
            {Edit && (
              <DropdownMenuItem
                className="capitalize text-font13 text-textColor  font-medium border-b border-lineColor cursor-pointer gap-x-4"
                onClick={handleEdit}
              >
                <p className="text-font14 font-normal text-center mx-auto">
                  Edit
                </p>
              </DropdownMenuItem>
            )}
            {/* Delete */}
            {Delete && (
              <DropdownMenuItem
                className="capitalize text-font13 text-textColor  font-medium border-b border-lineColor cursor-pointer gap-x-4"
                onClick={handleDelete}
              >
                <p className="text-font14 font-normal text-center mx-auto">
                  Delete
                </p>
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        )}
      </DropdownMenu>
    </>
  );
};

export default ActionDropDown;
