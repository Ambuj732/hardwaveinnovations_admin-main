"use client";
import Image, { StaticImageData } from "next/image";
const ListOfService = ({
  servicesImg,
  serviceName,
}: {
  serviceName?: string;
  servicesImg?: string | StaticImageData;
}) => {
  return (
    <div className="border border-lineColor bg-redColor w-full p-[6px] min-h-[80px] h-full rounded-[3px] cursor-pointer flex items-center justify-center shadow-md hover:border-redColor">
      <div className="w-full text-center">
        <Image
          src={servicesImg || ''}
          width={0}
          height={0}
          alt=""
          className="w-[30px] mx-auto"
        />
        <p className="text-white text-center font-medium text-font13 uppercase mt-1">
          {serviceName}
        </p>
      </div>
    </div>
  );
};

export default ListOfService;
