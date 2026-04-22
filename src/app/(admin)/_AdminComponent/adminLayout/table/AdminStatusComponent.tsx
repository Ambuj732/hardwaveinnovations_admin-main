import React from "react";

const AdminStatusComponent = ({ status }: { status: string }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
        return "bg-[#34C759]";
      case "SUCCESS":
        return "bg-[#34C759]";
      case "COMPLETED":
        return "bg-[#34C759]";
      case "error":
        return "bg-[#FF3B30]";
      case "PENDING":
        return "bg-[#FF9500]";
      case "inactive":
        return "bg-[#BFBFBF]";
      case "APPROVED":
        return "bg-[#43916f]";
      case "REJECTED":
        return "bg-[#FF3B30]";
      case "FAILED":
        return "bg-[#FF3B30]";
      case "CANCELLED":
        return "bg-[#FF3B30]";
      case "REVERSED":
        return "bg-[#BFBFBF]";
      case "PARTIALLY APPROVED":
        return "bg-[#af52de]";
      default:
        return "bg-[#437EF6]";
    }
  };
  return (
    <div
      className={`w-fit py-1 px-3 rounded-md text-white font-normal min-w-[100px] text-center ${getStatusColor(
        status
      )}`}
    >
      {status}
    </div>
  );
};

export default AdminStatusComponent;
