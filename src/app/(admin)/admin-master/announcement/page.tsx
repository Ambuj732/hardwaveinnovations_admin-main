"use client";
import Breadcrumb from "@/component/global/Breadcrumb";
import { useState } from "react";
import withAdminContent from "../../_AdminComponent/adminLayout/withAdminContent";
import AnnouncementModal from "./AnnouncementModal";
import AnnouncementTable from "./AnnouncementTable";
import DeleteModel from "../../_AdminComponent/DeleteModel";

const EnhancedAnnouncementTable = withAdminContent(
  AnnouncementTable,
  "admin_hub/master/announcement/"
);

const Page = () => {
  const [deleteModel, setDeleteModel] = useState(false);
  const [crtModel, setCrtModal] = useState(false);
  const [announcementItem, setAnnouncementItem] = useState({});
  const [refresh, setRefresh] = useState<string>("");
  const handleRefresh = () => {
    setRefresh(new Date().toString());
  };
  return (
    <div className="w-full h-full">
      {deleteModel && (
        <DeleteModel
          id={Number((announcementItem as unknown as { an_id: string })?.an_id)}
          deleteUrl="admin_hub/master/announcement/"
          idKey="an_id"
          setModel={setDeleteModel}
          model={deleteModel}
          onSuccess={handleRefresh}
        />
      )}
      {crtModel && (
        <AnnouncementModal
          setBannerModel={setCrtModal}
          bannerModel={crtModel}
          newsItem={announcementItem as Record<string, string>}
          onSuccess={handleRefresh}
        />
      )}
      <Breadcrumb
        firstLink="Masters"
        mainLink="Announcement"
        title="Announcement"
        CreateModel={() => {
          setAnnouncementItem({});
          setCrtModal(!crtModel);
        }}
        createBtn={true}
        createBtnTitle="Add"
      />
      <EnhancedAnnouncementTable
        key={refresh}
        setAnnouncementModal={setCrtModal}
        setAnnouncementItem={setAnnouncementItem}
        setAnnouncementDeleteModal={setDeleteModel}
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
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        {item.date}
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
