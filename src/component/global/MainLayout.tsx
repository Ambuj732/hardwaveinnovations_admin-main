"use client";
import React from "react";
const MainLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div className="h-[calc(100%-73px)] md:h-[calc(100%-142px)] w-screen overflow-hidden p-3">
      <div className="h-full border border-lineColor relative">{children}</div>
    </div>
  );
};

export default MainLayout;
