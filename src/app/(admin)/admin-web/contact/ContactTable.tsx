import { Status } from "@/component/global/Status";
import { useRouter } from "next/navigation";
import React, { useMemo } from "react";
import AdminActionButton from "../../_AdminComponent/AdminActionButton";
import TableAdminRows from "../../_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "../../_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";

const bannerHeader = [
  { label: "sr.no", width: "50px" },
  { label: "Name" },
  { label: "contact Number" },
  { label: "Email ID" },
  { label: "Subject" },
  { label: "Message" },
  { label: "type" },
  { label: "Status", align: "!text-center" },
  { label: "Action", width: "80px" },
];

interface ContactData {
  ce_id: string;
  name: string;
  contact_number: string;
  email: string;
  subject: string;
  message: string;
  type: string;
  status: string;
  custom_index: number;
  id: string;
  shop_name: string;
}

interface ContactTableProps {
  loading: boolean;
  allData: ContactData[];
}

const ContactTable = ({ loading, allData }: ContactTableProps) => {
  const router = useRouter();
  const BannerRows = useMemo(() => {
    return allData.map((data) => {
      const rowValues = [
        data.custom_index,
        <React.Fragment key={data?.custom_index}>
          <p>{data.name}</p>
          <p>{data.shop_name || ""}</p>
        </React.Fragment>,
        data.contact_number,
        data.email,
        data.subject,
        data.message,
        data.type,
        <div key={data?.ce_id} className="flex items-center justify-center">
          <Status key={data?.ce_id} status={data?.status?.replace(/\s+/g, "").toUpperCase()} />
        </div>,
        <AdminActionButton
          key={data?.ce_id}
          onEdit={true}
          ClickEdit={() => {
            router.push(`contact/${data?.id}`);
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
              totalHeaders={bannerHeader.length}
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
        hsnHeader={bannerHeader as headerAdminProps[]}
      >
        {BannerRows}
      </TableBodyWrapperAdmin>
    </>
  );
};

export default ContactTable;
