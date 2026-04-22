"use client";
import ActionButton from "@/component/global/ActionButton";
import DeleteModel from "@/component/global/DeleteModel";
import NoDataFound from "@/component/global/NoDataFound";
import Pagination from "@/component/global/Pagination";
import Sorting from "@/component/global/sorting/Sorting";
import { Status } from "@/component/global/Status";
import SwitchToggle from "@/component/global/SwitchToggle";
import TableLayout from "@/component/global/TableLayout";
import TableLoader from "@/component/global/TableLoader";
import { useState } from "react";
import { clients } from "../../../json";
const tableHeader = [
  { label: "Sr no" },
  { label: "Bank name" },
  { label: "branch name" },
  { label: "AC Number" },
  { label: "account type" },
  { label: "IFSC code" },
];
const BankList = () => {
  const [loading] = useState(false);
  const [active, setActive] = useState(true);
  const [deleteModel, setDeleteModel] = useState(false);
  return (
    <div className="w-full h-full overflow-hidden">
      <DeleteModel setModel={setDeleteModel} model={deleteModel} />
      <Sorting isFilterButton={true} />
      <TableLayout ClassName="!h-[calc(100%-95px)] overflow-auto">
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
                <th className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-center w-[120px]">
                  Status
                </th>
                <th className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-center w-[120px]">
                  on / off
                </th>
                <th className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-center w-[120px]">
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
                        {item.bannerType}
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
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        <div className="relative flex justify-center">
                          <Status active={true} status="active" />
                        </div>
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        <div className="relative flex justify-center">
                          <SwitchToggle
                            IsDeActive={active}
                            toggleClick={() => setActive(!active)}
                          />
                        </div>
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor text-end">
                        <div className="relative flex justify-center">
                          <ActionButton
                            onDelete={true}
                            onEdit={true}
                            setDeleteBtn={() => {
                              setDeleteModel(true);
                            }}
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

export default BankList;
