"use client";
import Breadcrumb from "@/component/global/Breadcrumb";
import DeleteModel from "@/component/global/DeleteModel";
import { useRouter } from "next/navigation";
import { useState } from "react";
import withAdminContent from "../../_AdminComponent/adminLayout/withAdminContent";
import ContactTable from "./ContactTable";

const EnhancedContactTable = withAdminContent(
  ContactTable,
  "admin_web/contact/enquiry/"
);
const Page = () => {
  const [deleteModel, setDeleteModel] = useState(false);
  const router = useRouter();
  return (
    <div className="w-full h-full">
      <DeleteModel setModel={setDeleteModel} model={deleteModel} />
      <Breadcrumb
        firstLink="Web"
        mainLink="contact Enquiry"
        title="contact Enquiry"
        // createBtn={true}
        // createBtnTitle="create"
        // CreateModel={() => router.push("../contact")}
      />
      <EnhancedContactTable />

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
                <th className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-end w-[100px]">
                  on / off
                </th>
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
                        {item.date}
                      </td>

                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        {item.title}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        {item.email}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        {item.mobile_no}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        {item.bannerType}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        {item.description}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        {item.description}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        <Status active={true} status="active" />
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor text-center">
                        <SwitchToggle
                          IsDeActive={active}
                          toggleClick={() => setActive(!active)}
                        />
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor text-end">
                        <ActionButton onView={true} />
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
    </div>
  );
};

export default Page;
