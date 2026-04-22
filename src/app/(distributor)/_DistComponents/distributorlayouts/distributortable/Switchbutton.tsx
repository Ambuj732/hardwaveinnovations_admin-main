import React from "react";

function Switchbutton({
  isdeactive,
  toggleclick,
}: {
  isdeactive: boolean;
  toggleclick: () => void;
}) {
  return (
    <label className="inline-flex items-center cursor-pointer">
      <div className="relative border border-grayBorder rounded-full">
        <input
          type="checkbox"
          value=""
          className="sr-only"
          onClick={toggleclick}
        />
        {/* <div className="relative w-7 h-4 bg-[--border] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white  after:rounded-full after:w-3 after:h-3 after:transition-all  peer-checked:bg-[--]"></div> */}
        <div
          className={`h-[13px] w-[23px] rounded-full  shadow-inner  ${
            !isdeactive ? "bg-redColor" : "bg-grayBorder"
          }`}
        ></div>
        <div
          className={` shadow-switch-1 absolute  top-[1px] h-[11px] w-[11px]  rounded-full  transition ${
            !isdeactive ? "left-[11px] bg-white" : "left-[1px] bg-white"
          }`}
        ></div>
      </div>
    </label>
  );
}

export default Switchbutton;
