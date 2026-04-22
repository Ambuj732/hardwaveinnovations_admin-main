import React, { useMemo } from "react";
import TableAdminRows from "../../_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "../../_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";
import AdminSwitchToggleButton from "../../_AdminComponent/AdminSwitchToggleButton";

const newsletterHeader = [
  { label: "sr.no", width: "50px" },
  { label: "Subscriber Name" },
  { label: "Email ID" },
  { label: "on / off", width: "120px", align: "!text-center" },
];

interface NewsletterItem {
  news_id: string;
  news_supplier_name: string;
  news_email_id: string;
  is_deactive: boolean;
  custom_index: number;
}

interface NewsletterTableProps {
  allData: NewsletterItem[];
  loading: boolean;
  setAllData: React.Dispatch<
    React.SetStateAction<Record<string, string | boolean>[]>
  >;
}

const NewsletterTable = ({
  allData,
  loading,
  setAllData,
}: NewsletterTableProps) => {
  const BannerRows = useMemo(() => {
    return allData.map((data) => {
      const rowValues = [
        data.custom_index,
        data.news_supplier_name,
        data.news_email_id,
        // <Status
        //   key={data?.banner_id}
        //   inactive={data?.is_deactive}
        //   status={data?.banner_status}
        // />,
        <AdminSwitchToggleButton
          id={data.news_id}
          idKey="news_id"
          url="admin_web/news/latter/"
          isdeactive={data.is_deactive}
          setData={setAllData}
          key={data.news_id}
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
              totalHeaders={newsletterHeader.length}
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
        hsnHeader={newsletterHeader as headerAdminProps[]}
      >
        {BannerRows}
      </TableBodyWrapperAdmin>
    </>
  );
};

export default NewsletterTable;
