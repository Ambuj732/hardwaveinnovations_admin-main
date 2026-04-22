"use client";
import InputTable from "@/component/FormField/InputTable";
import Image from "next/image";
import React, { useState } from "react";
import product from "@/img/product.webp";
import { AiOutlineCloseCircle } from "react-icons/ai";
interface Props {
  checkOutModal: boolean;
  setCheckOutModal: React.Dispatch<React.SetStateAction<boolean>>;
}
const CheckOutRetailerModal = ({ setCheckOutModal, checkOutModal }: Props) => {
  const [tbl, setTbl] = useState(true);
  return (
    <>
      {checkOutModal && (
        <div className=" overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative  w-full max-w-[380px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md">
              <div className="flex items-center justify-between px-3 py-3 w-full bg-grayColor rounded-t-md border-b border-lineColor">
                <p className="text-textColor text-font16 font-semibold uppercase">
                  Check Out
                </p>
                <AiOutlineCloseCircle
                  className="text-redColor size-5 cursor-pointer"
                  onClick={() => setCheckOutModal(false)}
                />
              </div>
              <form className="w-full">
                <div className="p-3 md:p-3 w-full">
                  <div className="border border-lineColor p-2 flex items-center justify-between w-full mb-4">
                    <div className="flex items-center justify-start gap-x-3">
                      <div className="w-[60px] h-[60px] flex items-center justify-center border border-lineColor">
                        <Image
                          src={product}
                          width={0}
                          height={0}
                          alt=""
                          className="w-full"
                        />
                      </div>
                      <div className="relative">
                        <h6 className="text-textColor font-medium text-font15 capitalize">
                          mantra
                        </h6>
                        <p className="text-[12px] font-medium text-textColor">
                          10
                        </p>
                      </div>
                    </div>
                    <p className="text-redColor text-font16 font-medium capitalize">
                      ₹10.00
                    </p>
                  </div>
                  <InputTable
                    label="Quantity"
                    placeholder="enter Quantity"
                    InputName="quantity"
                    mandatory={true}
                  />
                  {tbl && (
                    <div className="w-full">
                      <button
                        type="button"
                        className="redBtn"
                        onClick={() => setTbl(!tbl)}
                      >
                        continue
                      </button>
                    </div>
                  )}
                  {tbl ? (
                    ""
                  ) : (
                    <>
                      <div className="w-full mb-4 border border-lineColor">
                        <div className="flex items-center justify-between w-full border-b border-lineColor px-2 py-1">
                          <p className="text-textColor font-normal text-font14 capitalize">
                            product name
                          </p>
                          <h6 className="text-textColor font-semibold text-font14 capitalize">
                            mantra
                          </h6>
                        </div>
                        <div className="flex items-center justify-between w-full border-b border-lineColor px-2 py-1">
                          <p className="text-textColor font-normal text-font14 capitalize">
                            product price
                          </p>
                          <h6 className="text-textColor font-semibold text-font14 capitalize">
                            ₹10
                          </h6>
                        </div>
                        <div className="flex items-center justify-between w-full border-b border-lineColor px-2 py-1">
                          <p className="text-textColor font-normal text-font14 capitalize">
                            total quantity
                          </p>
                          <h6 className="text-textColor font-semibold text-font14 capitalize">
                            1584
                          </h6>
                        </div>
                        <div className="flex items-center justify-between w-full px-2 py-1">
                          <p className="text-textColor font-normal text-font14 capitalize">
                            Sub Total
                          </p>
                          <h6 className="text-textColor font-semibold text-font14 capitalize">
                            ₹15840
                          </h6>
                        </div>
                      </div>
                      <div className="relative w-full justify-center flex gap-x-1.5 md:gap-x-3 ">
                        <button
                          type="button"
                          className="redBtn"
                          onClick={() => setCheckOutModal(false)}
                        >
                          cancel
                        </button>

                        <button type="submit" className="redBtn">
                          submit
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CheckOutRetailerModal;
