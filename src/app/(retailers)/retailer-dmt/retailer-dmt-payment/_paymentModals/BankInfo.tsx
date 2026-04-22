"use client";
import React, { useState } from "react";
import { FaUniversity } from "react-icons/fa";
import { TiArrowSortedDown, TiArrowSortedUp } from "react-icons/ti";

const BankInfo = () => {
  const [toggle, setToggle] = useState(true);
  return (
    <>
      <div className="flex items-center justify-between px-3 py-3 w-full bg-grayColor rounded-t-md border-b border-lineColor">
        <p className="text-textColor text-font16 font-semibold uppercase">
          Sender Details
        </p>
        <p className="text-textColor text-font14 font-normal">
          Mobile No : <span className="font-semibold">9537665950</span>
        </p>
      </div>
      <div className="w-full p-3">
        <div className="border border-lineColor w-full rounded-md">
          <div
            className={`flex  items-center justify-between w-full px-2 py-1 cursor-pointer ${
              toggle ? "border-b border-lineColor" : "border-0"
            }`}
            onClick={() => setToggle(!toggle)}
          >
            <div className="flex items-center gap-x-3">
              <div className="w-[30px] h-[30px] bg-redColor flex items-center justify-center rounded-full">
                <FaUniversity className="text-white size-4" />
              </div>
              <div className="relative">
                <p className="text-font13 font-normal text-textColor capitalize">
                  Bank Name
                </p>
                <h6 className="text-font14 font-semibold text-textColor capitalize">
                  SBI - State bank of India
                </h6>
              </div>
            </div>

            <div className="relative">
              {toggle ? (
                <TiArrowSortedDown className="text-redColor size-6" />
              ) : (
                <TiArrowSortedUp className="text-redColor size-6" />
              )}
            </div>
          </div>
          {toggle && (
            <>
              <div className="w-full py-2 px-3 border-b border-lineColor">
                <div className="flex items-center justify-between w-full  mb-1">
                  <p className="text-redColor text-font13 font-medium capitalize">
                    account no
                  </p>
                  <p className="text-textColor text-font13 font-semibold">
                    750601501771
                  </p>
                </div>
                <div className="flex items-center justify-between w-full  mb-1">
                  <p className="text-redColor text-font13 font-medium capitalize">
                    ifsc code
                  </p>
                  <p className="text-textColor text-font13 font-semibold">
                    ICIC0004835
                  </p>
                </div>
                <div className="flex items-center justify-between w-full">
                  <p className="text-redColor text-font13 font-medium capitalize">
                    Beneficiary Name
                  </p>
                  <p className="text-textColor text-font13 font-semibold">
                    Divya Pavthawala
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="flex items-center justify-between w-full px-3 py-[6px] md:border-e border-lineColor">
                  <p className="text-redColor text-font13 font-medium capitalize">
                    Available Limit
                  </p>
                  <p className="text-textColor text-font13 font-semibold">
                    75000
                  </p>
                </div>
                <div className="flex items-center justify-between w-full px-3 py-[6px]">
                  <p className="text-redColor text-font13 font-medium capitalize">
                    Transaction AMT
                  </p>
                  <p className="text-textColor text-font13 font-semibold">
                    75000
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
      <div className="w-full p-3 pt-0">
        <h5 className="text-font14 font-semibold text-textColor capitalize mb-2">
          Transaction Mode
        </h5>
        <div className="block md:flex items-center justify-start w-full gap-x-3">
          <label className="flex items-center cursor-pointer border border-lineColor px-3 py-2 rounded shadow-md mb-3 md:mb-0">
            <input
              type="radio"
              name="IMPS"
              value="IMPS"
              className="appearance-none w-[9px] h-[9px] rounded-full border border-lineColor bg-lightgray checked:bg-redColor checked:border-redColor checked:ring-2 checked:ring-offset-2 checked:ring-redColor"
            />
            <span className="ml-3 text-font14 font-medium text-textColor">
              IMPS <span className="text-redColor">(Available 24 X 7)</span>
            </span>
          </label>
          <label className="flex items-center cursor-pointer border border-lineColor px-3 py-2 rounded shadow-md">
            <input
              type="radio"
              name="IMPS"
              value="IMPS"
              className="appearance-none w-[9px] h-[9px] rounded-full border border-lineColor bg-lightgray checked:bg-redColor checked:border-redColor checked:ring-2 checked:ring-offset-2 checked:ring-redColor"
            />
            <span className="ml-3 text-font14 font-medium text-textColor">
              NEFT{" "}
              <span className="text-redColor">(Within 2 hours, 24 X 7)</span>
            </span>
          </label>
        </div>
      </div>
    </>
  );
};

export default BankInfo;
