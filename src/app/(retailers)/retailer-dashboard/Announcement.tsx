"use client";
import React from "react";

const Announcement = () => {
  const Activates = [
    {
      title: "Operating Activities",
      description:
        "Lorem ipsum dolor sit amet consectetur. Tempor at viverra laoreet tempor rhoncus tellus faucibus integer. ",
    },
    {
      title: "Operating Activities",
      description:
        "Lorem ipsum dolor sit amet consectetur. Tempor at viverra laoreet tempor rhoncus tellus faucibus integer. ",
    },
    {
      title: "Operating Activities",
      description:
        "Lorem ipsum dolor sit amet consectetur. Tempor at viverra laoreet tempor rhoncus tellus faucibus integer. ",
    },
    {
      title: "Operating Activities",
      description:
        "Lorem ipsum dolor sit amet consectetur. Tempor at viverra laoreet tempor rhoncus tellus faucibus integer. ",
    },
    {
      title: "Operating Activities",
      description:
        "Lorem ipsum dolor sit amet consectetur. Tempor at viverra laoreet tempor rhoncus tellus faucibus integer. ",
    },
    {
      title: "Operating Activities",
      description:
        "Lorem ipsum dolor sit amet consectetur. Tempor at viverra laoreet tempor rhoncus tellus faucibus integer. ",
    },
  ];
  return (
    <div className="border border-lineColor mb-3 w-full shadow-lg h-[400px]">
      <div className="">
        <div className="w-full border-b border-lineColor py-2 px-3">
          <h5 className=" text-textColor text-font16 font-semibold capitalize">
            Announcement
          </h5>
        </div>
        <div className="h-[350px] px-2 py-2 overflow-hidden">
          <div className=" w-full border border-lineColor h-full overflow-auto whitespace-normal break-words horizontal-scroll">
            <div className="w-full">
              {Activates.map((item, index) => (
                <div
                  className="border-b  border-lineColor px-3 py-[6px] w-full"
                  key={index}
                >
                  <p className="text-textColor w-full text-font15 font-semibold mb-1 capitalize">
                    {item.title}
                  </p>
                  <p className="text-textColor w-full text-font13 font-normal leading-[21px] capitalize">
                    {item.description}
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

export default Announcement;
