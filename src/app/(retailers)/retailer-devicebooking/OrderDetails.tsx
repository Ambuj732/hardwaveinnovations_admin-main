import Image from "next/image";
import React from "react";
import product from "@/img/product.webp";
interface orderProps {
  OnBook?: () => void;
}
const OrderDetails = ({ OnBook }: orderProps) => {
  return (
    <div className="border border-lineColor w-full mb-3 shadow-xl rounded-md p-1.5">
      <div className="border border-lineColor w-full flex items-center rounded-md justify-center p-2 min-h-[150px]">
        <Image
          src={product}
          width={0}
          height={0}
          alt=""
          className="max-w-[150px] w-full max-h-[120px]"
        />
      </div>
      <div className="w-full p-2">
        <h6 className="text-textColor text-font15 font-semibold capitalize mb-1">
          mantra
        </h6>
        <p className="text-textColor text-font14 font-normal mb-1">100</p>
        <div className="flex items-center justify-between">
          <p className="text-redColor text-font14 font-medium">₹10.00</p>
          <button
            type="button"
            className="uppercase bg-redColor px-3 py-1 rounded-full text-white text-font13 font-normal cursor-pointer hover:bg-textColor"
            onClick={OnBook}
          >
            book
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
