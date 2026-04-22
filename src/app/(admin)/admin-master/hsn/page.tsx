"use client";
import Breadcrumb from "@/component/global/Breadcrumb";
import { useState } from "react";
import withAdminContent from "../../_AdminComponent/adminLayout/withAdminContent";
import DeleteModel from "../../_AdminComponent/DeleteModel";
import HsnModal from "./HsnModal";
import HsnTable from "./HsnTable";

const Page = () => {
  const [deleteModel, setDeleteModel] = useState(false);
  const [crtModel, setCrtModal] = useState(false);
  const [hsnItem, setHsnItem] = useState({});
  const [refresh, setRefresh] = useState<string>("");
  const handleRefresh = () => {
    setRefresh(new Date().toString());
  };

  const EnhancedHSNTable = withAdminContent(
    HsnTable,
    "admin_hub/master/hsn-sac/"
  );

  return (
    <div className="w-full h-full">
      {deleteModel && (
        <DeleteModel
          id={Number((hsnItem as unknown as { hsnsac_id: string })?.hsnsac_id)}
          deleteUrl="admin_hub/master/hsn-sac/"
          idKey="hsnsac_id"
          setModel={setDeleteModel}
          model={deleteModel}
          onSuccess={handleRefresh}
        />
      )}
      {crtModel && (
        <HsnModal setModel={setCrtModal} model={crtModel} hsnItem={hsnItem} />
      )}
      <Breadcrumb
        firstLink="Masters"
        mainLink=" HSN / SAC"
        title="HSN / SAC"
        CreateModel={() => {
          setHsnItem({});
          setCrtModal(!crtModel);
        }}
        createBtn={true}
        createBtnTitle="Add HSN / SAC "
      />
      <EnhancedHSNTable
        setHsnModal={setCrtModal}
        setHsnItem={setHsnItem}
        setHsnDeleteModal={setDeleteModel}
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
                        {item.title}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        {item.description}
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
