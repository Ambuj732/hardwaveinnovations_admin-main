"use client";
import withAdminContent from "@/app/(admin)/_AdminComponent/adminLayout/withAdminContent";
import DeleteModel from "@/app/(admin)/_AdminComponent/DeleteModel";
import Breadcrumb from "@/component/global/Breadcrumb";
import { useState } from "react";
import GroupModal from "./GroupModal";
import ServiceGroupTable from "./ServiceGroupTable.tsx";

const EnhancedServiceGroupTable = withAdminContent(
  ServiceGroupTable,
  "admin_web/service/group/"
);
const Page = () => {
  const [deleteModel, setDeleteModel] = useState(false);
  const [crtModel, setCrtModal] = useState(false);
  const [refresh, setRefresh] = useState<string>("");
  const [serviceGroupItem, setServiceGroupItem] = useState<{
    service_group_id: string;
    service_group_title: string;
    service_group_description: string;
  }>({
    service_group_id: "",
    service_group_title: "",
    service_group_description: "",
  });

  const handleRefresh = () => {
    setRefresh(new Date().toString());
  };

  return (
    <div className="w-full h-full">
      {deleteModel && (
        <DeleteModel
          setModel={setDeleteModel}
          model={deleteModel}
          id={Number(serviceGroupItem?.service_group_id) || 0}
          deleteUrl="admin_web/service/group/"
          idKey="service_group_id"
          onSuccess={handleRefresh}
        />
      )}
      {crtModel && (
        <GroupModal
          setBannerModel={setCrtModal}
          bannerModel={crtModel}
          serviceGroupItem={serviceGroupItem}
          serviceGroupId={Number(serviceGroupItem?.service_group_id) || 0}
          onSuccess={handleRefresh}
        />
      )}
      <Breadcrumb
        firstLink="Web"
        mainLink="Services Group"
        title="Services Group"
        CreateModel={() => {
          setServiceGroupItem({
            service_group_id: "",
            service_group_title: "",
            service_group_description: "",
          });
          setCrtModal(true);
        }}
        createBtn={true}
        createBtnTitle="Create"
      />
      <EnhancedServiceGroupTable
        key={refresh}
        setServiceGroupItem={setServiceGroupItem}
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
                        {item.title}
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
