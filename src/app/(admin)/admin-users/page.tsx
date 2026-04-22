"use client";
import Breadcrumb from "@/component/global/Breadcrumb";
import DeleteModel from "@/component/global/DeleteModel";
import { useRouter } from "next/navigation";
import { useState } from "react";
import UsersTable from "./UsersTable";


const UsersPage = () => {
  const [deleteModel, setDeleteModel] = useState(false);

  const [tableHeaderSort, setTableHeaderSort] = useState({
    totalBalanceSort: "",
    parentNameSort: "",
  });
  // const [loading] = useState(false);
  const router = useRouter();
  return (
    <div className="w-full h-full">
      <DeleteModel setModel={setDeleteModel} model={deleteModel} />
      <Breadcrumb
        firstLink="Users"
        mainLink="Users List"
        title="Users list"
        createBtn={true}
        createBtnTitle="create"
        CreateModel={() => router.push("./admin-users/newOnboarding")}
      />
      <UsersTable
        tableHeaderSort={tableHeaderSort}
        setTableHeaderSort={setTableHeaderSort}
      />
    </div>
  );
};

export default UsersPage;

{/* <Sorting isFilterButton={true} /> 
   <TableLayout>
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
          <th className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-end w-[120px]">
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
                  {item.bannerType}
                </td>
                <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                  {item.bannerType}
                </td>{" "}
                <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                  {item.bannerType}
                </td>
                <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                  {item.description}
                </td>
                <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                  {item.email}
                </td>
                <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                  465465
                </td>
                <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                  <StatusButton status="Approved" />
                </td>
                <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor text-end">
                  <ActionButton
                    onView={true}
                    ThreeDot={true}
                    ClickOverview={() =>
                      router.push("./admin-users/user_overview")
                    }
                  />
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
<Pagination /> */}