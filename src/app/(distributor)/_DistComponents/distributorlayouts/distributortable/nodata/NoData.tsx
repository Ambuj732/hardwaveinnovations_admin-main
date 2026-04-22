import Image from "next/image";
import React from "react";
import nodata from "@/img/no-record.svg";
function NoData() {
  return (
    <div className="flex items-center justify-center w-full h-[300px]">
      <Image
        src={nodata}
        alt=""
        width={0}
        height={0}
        className="max-w-[200px] w-full"
      />
    </div>
  );
}

export default NoData;
