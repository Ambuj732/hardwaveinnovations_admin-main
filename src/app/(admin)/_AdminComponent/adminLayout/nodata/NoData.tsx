import nodata from "@/img/no-record.svg";
import Image from "next/image";
function NoData() {
  return (
    <div className="flex items-center justify-center w-full max-h-[300px]">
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
