"use client";
import Breadcrumb from "@/component/global/Breadcrumb";
import { useState } from "react";
import withAdminContent from "../../_AdminComponent/adminLayout/withAdminContent";
import DeviceExportModal from "./DeviceExportModal";
import DeviceImportModal from "./DeviceImportModal";
import SerialNumberTable from "./SerialNumberTable";

const EnhancedSerialNumberTable = withAdminContent(
  SerialNumberTable,
  "admin_hub/device-serial-number/"
);
const Page = () => {
  const [impModel, setImpModal] = useState(false);
  const [ExpoModel, setExpoModal] = useState(false);
  const [loading, setLoading] = useState(false);
  return (
    <div className="w-full h-full">
      {impModel && (
        <DeviceImportModal setModel={setImpModal} model={impModel} />
      )}
      {ExpoModel && (
        <DeviceExportModal
          setModel={setExpoModal}
          model={ExpoModel}
        />
      )}
      <Breadcrumb
        title="Serial Number"
        firstLink="device booking"
        mainLink="Serial Number"
        importBtn={true}
        OnImport={() => setImpModal(!impModel)}
        exportBtn={true}
        OnExport={() => setExpoModal(!ExpoModel)}
      />
      <EnhancedSerialNumberTable />
      {/* <Sorting isFilterButton={true} /> */}
      {/* <TableLayout>
        <div className="overflow-auto h-full shadow-inner horizontal-scroll relative">
          <table
            className={`w-full ${
              loading || clients?.length === 0 ? "h-full" : "h-full"
            }`}
          >
            <thead className="w-full bg-TableHeader sticky top-0 z-10">
              <tr>
                {tableHeader.map((item, index) => (
                  <th
                    className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-start"
                    key={index}
                  >
                    {item.label}
                  </th>
                ))}
              </tr>
            </thead>
            {loading ? (
              <TableLoader />
            ) : (
              <tbody>
                {clients?.length > 0 ? (
                  clients.map((item, index) => (
                    <tr
                      key={index}
                      className="border-collapse hover:bg-grayColor/80 border-b border-lineColor"
                    >
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        {item.srNo}
                      </td>

                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        {item.bannerType}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        {item.bannerType}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        {item.bannerType}
                      </td>
                    </tr>
                  ))
                ) : (
                  <NoDataFound />
                )}
              </tbody>
            )}
          </table>
        </div>
      </TableLayout> */}
      {/* <Pagination /> */}
    </div>
  );
};

export default Page;
