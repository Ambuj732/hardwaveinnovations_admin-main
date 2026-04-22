"use client";
import { handleFundRequestDeleteServiceForm } from "@/apis/adminApis/managefunds/capitalAskApis";
import Breadcrumb from "@/component/global/Breadcrumb";
import { AdminContext } from "@/context/AdminContext";
import toast from "react-hot-toast";
import FundModal from "./FundModal";
import ConfirmationModal from "../_AdminComponent/ConfirmationModel";
import withAdminContent from "../_AdminComponent/adminLayout/withAdminContent";
import CapitalAskTable from "./CapitalAskTable";
import { useState } from "react";

const EnhancedCapitalAskTable = withAdminContent(
  CapitalAskTable,
  "control_panel/admin/fund-request/"
);

const Page = () => {
  const {
    addFundModal,
    setAddFundModal,
    setSelectedFundTransaction,
    SelectedIdForDelete,
    setSelectedIdForDelete,
    DeleteLoading,
    setDeleteLoading,
    setAdminWalletChange,
  } = AdminContext();
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setDeleteLoading(true);

    const formData = new FormData();
    formData.append("fr_id", SelectedIdForDelete?.toString());

    const response = await handleFundRequestDeleteServiceForm(formData);

    if (response?.status === "success") {
      toast.success(response.message);
      setAdminWalletChange(new Date()?.toString());
      setSelectedIdForDelete(0);
    } else {
      toast.error(response?.message);
    }
    setDeleteLoading(false);
  };

  return (
    <div className="w-full h-full">
      {SelectedIdForDelete !== 0 && (
        <ConfirmationModal
          toggle={SelectedIdForDelete !== 0}
          handleClose={() => setSelectedIdForDelete(0)}
          handleDelete={handleDelete}
          DeleteLoading={DeleteLoading}
        />
      )}
      {addFundModal && (
        <FundModal setToggle={setAddFundModal} toggle={addFundModal} />
      )}
      {/* <ImageOverview setImgOverview={setImgModal} imgOverview={imgModal} /> */}
      <Breadcrumb
        firstLink="Capital Management"
        mainLink="Capital Ask List"
        title="Capital Ask"
        CreateModel={() => {
          setAddFundModal(true);
          setSelectedFundTransaction(0);
        }}
        createBtn={true}
        createBtnTitle="Add Capital"
      />
      <EnhancedCapitalAskTable />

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
                        {item.date}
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
                        10000
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        {item.description}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        <PiPrinterFill
                          className="text-redColor size-5 cursor-pointer"
                          onClick={() => setImgModal(!imgModal)}
                        />
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        <Status active={true} status="active" />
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
