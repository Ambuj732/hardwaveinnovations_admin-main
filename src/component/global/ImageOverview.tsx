"use client";
import Image from "next/image";
import React from "react";
import overview from "@/img/about.png";
import { AiOutlineCloseCircle } from "react-icons/ai";
interface Props {
  imgOverview: boolean;
  setImgOverview: React.Dispatch<React.SetStateAction<boolean>>;
  imageUrl: string;
}
const ImageOverview = ({ setImgOverview, imgOverview, imageUrl }: Props) => {
  return (
    <>
      {imgOverview && (
        <div className=" overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative  w-full max-w-[350px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md">
              <div className="flex items-center justify-between px-3 py-[10px] w-full bg-grayColor rounded-t-md border-b border-lineColor">
                <p className="text-textColor text-font16 font-semibold uppercase">
                  image overview
                </p>
                <AiOutlineCloseCircle
                  className="text-redColor size-5 cursor-pointer"
                  onClick={() => setImgOverview(false)}
                />
              </div>
              <div className="p-3 md:p-5 w-full text-center flex items-center justify-center">
                <Image
                  src={imageUrl}
                  alt=""
                  width={500}
                  height={500}
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ImageOverview;
