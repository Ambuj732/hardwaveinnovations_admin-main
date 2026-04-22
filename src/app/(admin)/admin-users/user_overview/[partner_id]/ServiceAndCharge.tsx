"use client";
import NoDataFound from "@/component/global/NoDataFound";
import Pagination from "@/component/global/Pagination";
import Sorting from "@/component/global/sorting/Sorting";
import SwitchToggle from "@/component/global/SwitchToggle";
import TableLayout from "@/component/global/TableLayout";
import TableLoader from "@/component/global/TableLoader";
import { useState } from "react";
import { MdRemoveRedEye } from "react-icons/md";
import { clients } from "../../../json";
import ChargesModal from "./OverviewComponent/ChargesModal";
const tableHeader = [
  { label: "Sr no" },
  { label: "Service Name" },
  { label: "Service Provider name" },
  { label: "HSN/SAC Code" },
];
const ServiceAndCharge = () => {
  const [loading] = useState(false);
  const [active, setActive] = useState(true);
  const [modal, setModal] = useState(false);
  return (
    <div className="w-full h-full overflow-hidden">
      <Sorting isFilterButton={true} />
      <ChargesModal drp={modal} setDrp={setModal} title="Charges" />
      <TableLayout ClassName="!h-[calc(100%-95px)] overflow-auto">
        <div className="overflow-auto h-full shadow-inner horizontal-scroll relative">
          <table
            className={`w-full ${loading || clients?.length === 0 ? "h-full" : "h-full"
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
                <th className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-center w-[120px]">
                  charge
                </th>
                <th className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-center w-[120px]">
                  on / off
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
                        {item.bannerType}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        {item.description}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        <div className="relative flex justify-center">
                          <MdRemoveRedEye
                            className="size-5 text-redColor cursor-pointer"
                            onClick={() => setModal(!modal)}
                          />
                        </div>
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        <div className="flex justify-center">
                          <SwitchToggle
                            IsDeActive={active}
                            toggleClick={() => setActive(!active)}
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
      </TableLayout>
      <Pagination />
    </div>
  );
};

export default ServiceAndCharge;
