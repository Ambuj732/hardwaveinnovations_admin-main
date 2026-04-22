import React, { useMemo } from "react";
import AdminActionButton from "../../_AdminComponent/AdminActionButton";
import TableAdminRows from "../../_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "../../_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";
import AdminSwitchToggleButton from "../../_AdminComponent/AdminSwitchToggleButton";
// import BannerModal from "./BannerModal";

const announcementHeader = [
  { label: "sr.no", width: "50px" },
  { label: "Title" },
  { label: "Link" },
  { label: "Description" },
  { label: "On/Off", width: "120px", align: "!text-center" },
  { label: "action", width: "80px" },
];

interface NewsItem {
  an_id: number;
  an_title: string;
  an_link: string;
  an_desc: string;
  is_deactive: boolean;
  custom_index: number;
}

interface Props {
  allData: NewsItem[];
  loading: boolean;
  setAllData: React.Dispatch<
    React.SetStateAction<Record<string, string | boolean>[]>
  >;
  setAnnouncementModal: React.Dispatch<React.SetStateAction<boolean>>;
  setAnnouncementItem: React.Dispatch<React.SetStateAction<NewsItem>>;
  setAnnouncementDeleteModal: React.Dispatch<React.SetStateAction<boolean>>;
}

const AnnouncementTable = ({
  allData,
  loading,
  setAllData,
  setAnnouncementModal,
  setAnnouncementItem,
  setAnnouncementDeleteModal,
}: Props) => {
  const BannerRows = useMemo(() => {
    return allData.map((data) => {
      const rowValues = [
        data.custom_index,
        data.an_title,
        data.an_link,
        <p
          key={data.an_id}
          dangerouslySetInnerHTML={{
            __html:
              data.an_desc.length > 100
                ? data.an_desc.slice(0, 100) + "..."
                : data.an_desc,
          }}
        />,
        <div key={data?.an_id} className="flex items-center justify-center">
          <AdminSwitchToggleButton
            key={data?.an_id}
            id={data.an_id as unknown as string}
            idKey="an_id"
            isdeactive={data?.is_deactive}
            url="admin_hub/master/announcement/"
            setData={setAllData}
          />
        </div>,
        <AdminActionButton
          key={data?.an_id}
          onDelete={true}
          onEdit={true}
          setDeleteBtn={() => {
            setAnnouncementDeleteModal(true);
            setAnnouncementItem(data);
          }}
          ClickEdit={() => {
            setAnnouncementModal(true);
            setAnnouncementItem(data);
          }}
        />,
      ];
      return (
        <tr
          key={data?.custom_index}
          className="border-collapse hover:bg-grayColor/80 border-b border-lineColor"
        >
          {rowValues.map((item: string | React.ReactNode, index: number) => (
            <TableAdminRows
              key={index}
              cell={item}
              thIndex={index}
              totalHeaders={announcementHeader.length}
            />
          ))}
        </tr>
      );
    });
  }, [allData]);

  return (
    <>
      <TableBodyWrapperAdmin
        loader={loading}
        dataLength={allData.length}
        hsnHeader={announcementHeader as headerAdminProps[]}
      >
        {BannerRows}
      </TableBodyWrapperAdmin>
    </>
  );
};

export default AnnouncementTable;
