"use client";
import Breadcrumb from "@/component/global/Breadcrumb";
import { useState } from "react";
import withAdminContent from "../../_AdminComponent/adminLayout/withAdminContent";
import BankLIstTable from "./BankLIstTable";
import DeleteModel from "../../_AdminComponent/DeleteModel";
import { useRouter } from "next/navigation";

const EnhancedBankListTable = withAdminContent(
  BankLIstTable,
  "admin_hub/banks/bank-details/"
);

const Page = () => {
  const router = useRouter();
  const [deleteModel, setDeleteModel] = useState(false);
  const [DeleteId, setDeleteId] = useState("");
  return (
    <div className="w-full h-full">
      {deleteModel && (
        <DeleteModel
          id={Number(DeleteId)}
          deleteUrl="admin_hub/banks/bank-details/"
          idKey="bank_details_id"
          setModel={setDeleteModel}
          model={deleteModel}
        />
      )}
      <Breadcrumb
        firstLink="Capital Management"
        mainLink="Bank List"
        title="Bank List"
        CreateModel={() =>
          router.push("/admin-managefunds/bank_list/bankform/0")
        }
        createBtn={true}
        createBtnTitle="add bank"
      />
      <EnhancedBankListTable
        SetDeleteModal={setDeleteModel}
        SetDeleteId={setDeleteId}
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
                        STATE BANK OF INDIA
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        koffeekodes
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        520101270982465
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        SAVINGS
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        SBIN0060466
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        CDM Deposit
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor text-end">
                        <ActionButton
                          onDelete={true}
                          onEdit={true}
                          setDeleteBtn={() => {
                            setDeleteModel(true);
                          }}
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
      </TableLayout> */}
      {/* <Pagination /> */}
    </div>
  );
};

export default Page;
