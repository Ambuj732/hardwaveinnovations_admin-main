import Image from "next/image";
import React from "react";
import btnloader from "@/img/btnLoader.gif";
const ButtonLoader = ({ className }: { className?: string }) => {
  return (
    <div className="flex justify-center items-center w-full">
      <Image
        src={btnloader}
        alt="btnloader"
        width={0}
        height={0}
        className={`size-[17px] ${className}`}
      />
    </div>
  );
};

export default ButtonLoader;
