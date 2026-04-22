import Image from "next/image";
import React from "react";
import loader from "@/images/FullPageLoader.gif";

const FullPageLoader = ({
  fullPageLoaderToggle,
}: {
  fullPageLoaderToggle: boolean;
}) => {
  return (
    <>
      {fullPageLoaderToggle && (
        <div className="overflow-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <Image
            src={loader}
            alt=""
            width={3000}
            height={3000}
            quality={100}
            className="w-[150px] h-[150px] overflow-hidden rounded-md"
          />
        </div>
      )}
    </>
  );
};

export default FullPageLoader;
