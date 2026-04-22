"use client";
import React from "react";

type StatusType =
  | "Approved"
  | "Pending"
  | "Rejected"
  | "Deactivated"
  | "Blocked";

const StatusButton = ({
  status = "Pending",
  className,
}: {
  status: StatusType;
  className?: string;
}) => {
  const statusColor: Record<StatusType, string> = {
    Approved: "bg-[#4EA482]",
    Pending: "bg-[#FF9500]",
    Rejected: "bg-[#FF3B30]",
    Deactivated: "bg-[#FF0000]",
    Blocked: "bg-[#facc15]",
  };

  const backgroundColor = statusColor[status] || "bg-yellow";

  return (
    <div
      className={`text-font13 rounded-[2px] ${backgroundColor} text-center w-full text-white px-2 py-1 uppercase font-normal ${className}`}
    >
      {status}
    </div>
  );
};

export default StatusButton;
