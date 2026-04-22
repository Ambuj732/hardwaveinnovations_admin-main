"use client";
import React from "react";

const RetailerLoginActivity = () => {
  const Activates = [
    {
      ip: "Logged In IP : 50.17.141.163",
      logged: "Login Time : 23-07-2025 11:37 AM",
    },
    {
      ip: "Logged In IP : 50.17.141.163",
      logged: "Login Time : 23-07-2025 11:37 AM",
    },
    {
      ip: "Logged In IP : 50.17.141.163",
      logged: "Login Time : 23-07-2025 11:37 AM",
    },
    {
      ip: "Logged In IP : 50.17.141.163",
      logged: "Login Time : 23-07-2025 11:37 AM",
    },
    // {
    //   ip: "Logged In IP : 50.17.141.163",
    //   logged: "Login Time : 23-07-2025 11:37 AM",
    // },
    // {
    //   ip: "Logged In IP : 50.17.141.163",
    //   logged: "Login Time : 23-07-2025 11:37 AM",
    // },
    // {
    //   ip: "Logged In IP : 50.17.141.163",
    //   logged: "Login Time : 23-07-2025 11:37 AM",
    // },
    // {
    //   ip: "Logged In IP : 50.17.141.163",
    //   logged: "Login Time : 23-07-2025 11:37 AM",
    // },
    // {
    //   ip: "Logged In IP : 50.17.141.163",
    //   logged: "Login Time : 23-07-2025 11:37 AM",
    // },
    // {
    //   ip: "Logged In IP : 50.17.141.163",
    //   logged: "Login Time : 23-07-2025 11:37 AM",
    // },
  ];
  return (
    <div className="border border-lineColor mb-3 w-full shadow-lg h-[400px]">
      <div className="">
        <div className="w-full border-b border-lineColor py-2 px-3">
          <h5 className=" text-textColor text-font16 font-semibold capitalize">
            Login Activates
          </h5>
        </div>
        <div className="h-[350px] px-2 py-2 overflow-hidden">
          <div className=" w-full border border-lineColor h-full overflow-auto whitespace-normal break-words horizontal-scroll">
            <div className="w-full">
              {Activates.map((item, index) => (
                <div
                  className="border-b  border-lineColor px-3 py-[6px] w-full flex gap-x-2.5 items-center justify-between"
                  key={index}
                >
                  <p className="text-redColor w-full text-font14 font-medium capitalize">
                    {item.ip}
                  </p>
                  <p className="text-textColor w-full text-font14 font-normal capitalize">
                    {item.logged}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RetailerLoginActivity;
