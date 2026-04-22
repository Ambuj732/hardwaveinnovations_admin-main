"use client";
import Breadcrumb from "@/component/global/Breadcrumb";
import { useState } from "react";
import withAdminContent from "../../_AdminComponent/adminLayout/withAdminContent";
import DeleteModel from "../../_AdminComponent/DeleteModel";
import PartnerModal from "./PartnerModal";
import PartnerTable from "./PartnerTable";

const EnhancedBannerTable = withAdminContent(
  PartnerTable,
  "admin_web/partner/"
);

const Page = () => {
  const [deleteModel, setDeleteModel] = useState(false);
  const [crtModel, setCrtModal] = useState(false);
  const [refresh, setRefresh] = useState<string>("");
  const [partnerItem, setPartnerItem] = useState<{
    partners_id: string;
    partners_name: string;
    partners_logo_image: string;
    partners_description: string;
    is_deactive: boolean;
    custom_index: number;
  }>({
    partners_id: "",
    partners_name: "",
    partners_logo_image: "",
    partners_description: "",
    is_deactive: false,
    custom_index: 0,
  });
  const handleRefresh = () => {
    setRefresh(new Date().toString());
  };

  return (
    <div className="w-full h-full">
      {deleteModel && (
        <DeleteModel
          id={Number(partnerItem?.partners_id) || 0}
          deleteUrl="admin_web/partner/"
          idKey="banner_id"
          setModel={setDeleteModel}
          model={deleteModel}
          onSuccess={handleRefresh}
        />
      )}
      {crtModel && (
        <PartnerModal
          partnerItem={partnerItem}
          setBannerModel={setCrtModal}
          bannerModel={crtModel}
          partnerId={Number(partnerItem?.partners_id) || 0}
          setPartnerItem={setPartnerItem}
          onSuccess={handleRefresh}
        />
      )}
      <Breadcrumb
        title="partners"
        firstLink="Web"
        mainLink="Partners"
        CreateModel={() => setCrtModal(!crtModel)}
        createBtn={true}
        createBtnTitle="create"
      />
      {/* <Sorting isFilterButton={true} /> */}

      <EnhancedBannerTable
        key={refresh}
        setPartnerItem={setPartnerItem}
        setDeleteModal={setDeleteModel}
        setBannerModal={setCrtModal}
      />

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
                        <div className="relative">
                          <Image
                            src={bannerImg}
                            width={0}
                            height={0}
                            alt="bannerImg"
                            className="max-w-[100px]"
                          />
                        </div>
                      </td>

                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        {item.bannerType}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        {item.description}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        <Status active={true} status="active" />
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        <SwitchToggle
                          IsDeActive={active}
                          toggleClick={() => setActive(!active)}
                        />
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
