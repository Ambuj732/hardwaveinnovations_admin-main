"use client";
import React from "react";

function DistributorMaincontent({
  children,
  MaincontentclassName,
}: {
  children: React.ReactNode;
  MaincontentclassName?: string;
}) {
  return (
    <div
      className={`w-full h-full overflow-hidden shadow-lg border border-grayBorder ${MaincontentclassName}`}
    >
      {children}
    </div>
  );
}

export default DistributorMaincontent;
