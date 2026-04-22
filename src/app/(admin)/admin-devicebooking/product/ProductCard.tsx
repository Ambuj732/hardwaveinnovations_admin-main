import Image from "next/image";
import React from "react";
import { PiEyeFill, PiEyeSlashFill } from "react-icons/pi";
import { RiEdit2Fill } from "react-icons/ri";

const ProductCard = ({
  productImage,
  brandName,
  modalName,
  price,
  isDeactive,
  handleClick,
  handleVisibilityToggle,
  handleEditClick,
}: // handleDeleteClick,
{
  productImage: string;
  brandName: string;
  modalName: string;
  price: string;
  isDeactive: boolean;
  handleClick: () => void;
  handleVisibilityToggle: () => void;
  handleEditClick: () => void;
  // handleDeleteClick: () => void;
}) => {
  return (
    <>
      <div
        className={`border border-grayBorder w-full mb-5 rounded-md hover:border-redColor shadow-xl transition-all duration-300 ease-in ${
          isDeactive ? "opacity-50 " : ""
        }`}
      >
        <div onClick={handleClick}>
          <div className="flex justify-center items-center p-2 min-h-[215px]">
            <Image
              src={productImage}
              width={3000}
              height={0}
              alt=""
              className="w-full max-w-full max-h-[200px] m-auto text-center"
              unoptimized
            />
          </div>
          <div className="w-full px-3 ">
            <h6 className="text-textColor font-semibold text-font14 mb-[6px]">
              <span className="uppercase">name:</span> {brandName}
            </h6>
            <div className="w-full flex justify-between items-center">
              <p className="text-textColor font-medium text-font13">
                {modalName}
              </p>
              <p className="text-textColor font-medium text-font13">₹{price}</p>
            </div>
          </div>
        </div>
        <div className="flex gap-2 items-center w-full px-3 py-2 bg-tableHover rounded-b-md">
          <div className="bg-white p-[4px] border border-grayBorder rounded-[2px] cursor-pointer">
            <RiEdit2Fill
              className="text-redColor text-[25px] p-1 rounded-full"
              onClick={() => handleEditClick()}
            />
          </div>
          <div className="bg-white p-[4px] border border-grayBorder rounded-[2px] cursor-pointer">
            {isDeactive ? (
              <PiEyeSlashFill
                className="text-redColor text-[25px] p-1 rounded-full"
                onClick={() => handleVisibilityToggle()}
              />
            ) : (
              <PiEyeFill
                className="text-redColor text-[25px] p-1 rounded-full"
                onClick={() => handleVisibilityToggle()}
              />
            )}
          </div>
          {/* <div className="bg-white p-[4px] border border-grayBorder rounded-[2px] cursor-pointer">
              <RiDeleteBinFill
                className="text-redColor text-[25px] p-1 rounded-full"
                onClick={() => {
                  handleDeleteClick();
                }}
              />
            </div> */}
        </div>
      </div>
    </>
  );
};

export default ProductCard;
