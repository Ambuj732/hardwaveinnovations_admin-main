"use client";
import Breadcrumb from "@/component/global/Breadcrumb";
import React from "react";
import withAdminContent from "../../_AdminComponent/adminLayout/withAdminContent";
import CategoryModal from "./CategoryModal";
import CategoryTable from "./CategoryTable";

const EnhancedCategoryTable = withAdminContent(
  CategoryTable,
  "admin_hub/device-category/"
);
const Page = () => {
  const [categoryModal, setCategoryModal] = React.useState(false);
  return (
    <div className="w-full h-full">
      {categoryModal && (
        <CategoryModal setModel={setCategoryModal} model={categoryModal} />
      )}
      <Breadcrumb
        title="product Category"
        firstLink="device booking"
        mainLink="product Category"
        CreateModel={() => setCategoryModal(!categoryModal)}
        createBtn={true}
        createBtnTitle="add"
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
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        {item.description}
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
      <EnhancedCategoryTable />
    </div>
  );
};

export default Page;
