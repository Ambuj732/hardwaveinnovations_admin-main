import nodata from "@/img/no-record.svg";
import Image from "next/image";
const NoDataFound = () => {
  return (
    <>
      <tr className="relative ">
        <td className="p-0">
          <div className="absolute inset-0 flex items-center justify-center">
            <Image
              unoptimized={true}
              src={nodata}
              width={0}
              height={0}
              alt=""
              className="xl:max-w-[200px] max-w-[150px] w-full"
            />
          </div>
        </td>
      </tr>
    </>
  );
};

export default NoDataFound;
