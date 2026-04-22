"use client";
import Breadcrumb from "@/component/global/Breadcrumb";
import { useState } from "react";
import withAdminContent from "../../_AdminComponent/adminLayout/withAdminContent";
import ServiceModal from "./ServiceModal";
import ServiceTable from "./ServiceTable";

const EnhancedServiceTable = withAdminContent(
  ServiceTable,
  "admin_hub/master/service/"
);

const Page = () => {
  const [crtModel, setCrtModal] = useState(false);
  const [serviceItem, setServiceItem] = useState({});
  return (
    <div className="w-full h-full">
      {crtModel && (
        <ServiceModal
          setModel={setCrtModal}
          model={crtModel}
          serviceItem={serviceItem}
        />
      )}
      <Breadcrumb firstLink="services" mainLink="Service" title="Service" />
      <EnhancedServiceTable
        setServiceModal={setCrtModal}
        setServiceItem={setServiceItem}
      />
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
                <th className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-end w-[80px]">
                  Action
                </th>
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
                        {item.title}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        {item.description}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        <SwitchToggle
                          IsDeActive={active}
                          toggleClick={() => setActive(!active)}
                        />
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor text-center">
                        <div className="flex justify-center items-center">
                          <ActionButton
                            onEdit={true}
                            ClickEdit={() => setCrtModal(!crtModel)}
                          />
                        </div>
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
