"use client";
import Image from "next/image";
import React, { useState } from "react";
import profileImg from "@/img/user.png";

const ProfileDetails = () => {
  const [retailerTabs, setRetailerTabs] = useState("Retailer");
  return (
    <div className="w-full h-full">
      <div className="w-full p-3">
        <div className="flex items-center gap-x-5 w-full">
          <div className="max-w-[140px] w-full h-[140px] border-4 border-lineColor">
            <Image
              src={profileImg}
              width={0}
              height={0}
              alt=""
              className="object-cover h-full"
            />
          </div>
          <div className="relative">
            <h5 className="capitalize text-font14 md:text-font18 font-semibold mb-1 text-textColor">
              CHAUHAN HITESHKUMAR RAJUBHAI
            </h5>
            <p className="text-textColor text-font14 font-normal">
              Partner ID: <span className="font-semibold">RT50001</span>
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center  w-full border-y border-lineColor">
        <div
          className={`w-full px-3 py-2   text-font15 font-medium capitalize text-center cursor-pointer ${
            retailerTabs === "Retailer"
              ? "bg-redColor text-white"
              : "bg-white text-textColor"
          }`}
          onClick={() => setRetailerTabs("Retailer")}
        >
          Retailer Information
        </div>
        <div
          className={`w-full px-3 py-2   text-font15 font-medium capitalize text-center cursor-pointer ${
            retailerTabs === "Company"
              ? "bg-redColor text-white"
              : "bg-white text-textColor"
          }`}
          onClick={() => setRetailerTabs("Company")}
        >
          Company Information
        </div>
      </div>
      <div className="w-full p-3">
        {retailerTabs === "Retailer" && (
          <>
            <div className="w-full mb-3">
              <p className="text-textColor capitalize text-font14 font-normal">
                Name
              </p>
              <h6 className="text-textColor capitalize text-font14 font-semibold mb-1">
                CHAUHAN HITESHKUMAR RAJUBHAI
              </h6>
            </div>
            <div className="w-full mb-3">
              <p className="text-textColor capitalize text-font14 font-normal">
                Contact Number
              </p>
              <h6 className="text-textColor capitalize text-font14 font-semibold mb-1">
                8849279590
              </h6>
            </div>
            <div className="w-full mb-3">
              <p className="text-textColor capitalize text-font14 font-normal">
                Email ID
              </p>
              <h6 className="text-textColor capitalize text-font14 font-semibold mb-1">
                nilkanth.koffeekodes@gmail.com
              </h6>
            </div>
            <div className="w-full mb-3">
              <p className="text-textColor capitalize text-font14 font-normal">
                Role name
              </p>
              <h6 className="text-textColor capitalize text-font14 font-semibold mb-1">
                RETAILER
              </h6>
            </div>
          </>
        )}
        {retailerTabs === "Company" && (
          <>
            <div className="w-full mb-3">
              <p className="text-textColor capitalize text-font14 font-normal">
                Company Name
              </p>
              <h6 className="text-textColor capitalize text-font14 font-semibold mb-1">
                koffeekodes
              </h6>
            </div>
            <div className="w-full mb-3">
              <p className="text-textColor capitalize text-font14 font-normal">
                Address
              </p>
              <h6 className="text-textColor capitalize text-font14 font-semibold mb-1">
                chotra, Chotra, Nageshri, Rajula, Amreli, Gujarat, 365545, India
              </h6>
            </div>
            <div className="w-full mb-3">
              <p className="text-textColor capitalize text-font14 font-normal">
                GST Number
              </p>
              <h6 className="text-textColor capitalize text-font14 font-semibold mb-1">
                -
              </h6>
            </div>
            <div className="w-full mb-3">
              <p className="text-textColor capitalize text-font14 font-normal">
                GST type
              </p>
              <h6 className="text-textColor capitalize text-font14 font-semibold mb-1">
                -
              </h6>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ProfileDetails;
