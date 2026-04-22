"use client";
import Breadcrumb from "@/component/global/Breadcrumb";
import useAdminGetData from "@/hooks/AdminHooks/useAdminGetData";
import React from "react";
import { useLocalStorage } from "usehooks-ts";
import withAdminContent from "../_AdminComponent/adminLayout/withAdminContent";
import AdminBusinessTable from "./AdminBusinessTable";
import AdminGstReportTable from "./AdminGstReportTable";
import AdminServiceRetailerTable from "./AdminServiceRetailerTable";
import AdminTdsReportTable from "./AdminTdsReportTable";
import ServicesTabs from "./ServicesTabs";

const Page = () => {
  const [spId, setSpId] = React.useState<number>(0);
  const [reportsValue] = useLocalStorage("reportsValue", "");
  const { allData: serviceProviderdata, loading } = useAdminGetData({
    URL: "admin_hub/transaction/services/",
    payload: {
      sp_id: "0",
      page_number: 1,
      page_size: 150,
    },
  });

  const ReportUrls = (() => {
    switch (reportsValue) {
      case "service_transaction":
        return "admin_hub/transactions/transaction/";
      case "service_retailers":
        return "admin_hub/admin/report/";
      case "tds_report":
        return "admin_hub/admin/report/";
      case "gst_report":
        return "admin_hub/admin/report/";
      default:
        return "admin_hub/transactions/transaction/";
    }
  })();

  const reportsTables = (() => {
    switch (reportsValue) {
      case "service_transaction":
        return AdminBusinessTable;
      case "service_retailers":
        return AdminServiceRetailerTable;
      case "tds_report":
        return AdminTdsReportTable;
      case "gst_report":
        return AdminGstReportTable;
      default:
        return AdminBusinessTable;
    }
  })();
  const EnhancedReportTable = withAdminContent(
    reportsTables,
    ReportUrls
    // {},
    // {
    //   className:
    //     reportsValue === "service_retailers" ||
    //     reportsValue === "service_transaction"
    //       ? "md:!h-[calc(100%-230px)] !h-[calc(100%-215px)]"
    //       : "",
    // },
    // {
    //   sp_id: spId ? spId.toString() : "0",
    //   ...(reportsValue === "service_retailers" && { is_service: "false" }),
    //   ...(reportsValue === "tds_report" && { is_tds: "true" }),
    //   ...(reportsValue === "gst_report" && { is_tds: "false" }),
    // },
    // "",
    // [
    //   {
    //     type: "select",
    //     name: "transaction_status",
    //     label: "Transaction Status",
    //     options: [
    //       { value: "SUCCESS", label: "SUCCESS" },
    //       { value: "PENDING", label: "PENDING" },
    //       { value: "FAILED", label: "FAILED" },
    //     ],
    //   },
    // ]
  );
  return (
    <div className="w-full h-full">
      <Breadcrumb firstLink="Reports" mainLink="business" title="Reports" />
      <ServicesTabs />
      <EnhancedReportTable />
    </div>
  );
};

export default Page;
