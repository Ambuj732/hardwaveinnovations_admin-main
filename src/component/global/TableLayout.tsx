"use client";
import React from "react";
const TableLayout = ({
  ClassName,
  children,
}: Readonly<{
  children: React.ReactNode;
  ClassName?: string;
}>) => {
  return (
    <div
      className={`h-[calc(100%-143px)] md:h-[calc(100%-155px)]  overflow-auto relative ${ClassName}`}
    >
      <div className="w-full relative h-full whitespace-nowrap">{children}</div>
    </div>
  );
};

export default TableLayout;
