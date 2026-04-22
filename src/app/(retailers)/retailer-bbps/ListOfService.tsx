"use client";
import React from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import Image, { StaticImageData } from "next/image";
const ListOfService = ({
  servicesImg,
  serviceName,
}: {
  serviceName?: string;
  servicesImg?: string | StaticImageData;
}) => {
  return (
    <Tooltip>
      <TooltipTrigger>
        <div className="border border-lineColor w-full p-[6px] min-h-[80px] h-full rounded-[3px] cursor-pointer flex items-center justify-center shadow-md hover:border-redColor">
          <div className="w-full text-center">
            <Image
              src={servicesImg || ''}
              width={0}
              height={0}
              alt=""
              className="w-[30px] mx-auto"
            />
            <p className="text-textColor text-center font-medium text-font13 uppercase mt-1">
              {serviceName}
            </p>
          </div>
        </div>
      </TooltipTrigger>
      <TooltipContent>
        <p className="text-redColor text-font13 font-medium capitalize">
          Open {serviceName}
        </p>
      </TooltipContent>
    </Tooltip>
  );
};

export default ListOfService;
