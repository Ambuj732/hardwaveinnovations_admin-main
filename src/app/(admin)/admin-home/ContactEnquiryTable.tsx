import ImageOverview from "@/component/global/ImageOverview";
import { Status } from "@/component/global/Status";
import useAdminGetData from "@/hooks/AdminHooks/useAdminGetData";
import { useRouter } from "next/navigation";
import React, { useMemo } from "react";
import AdminActionButton from "../_AdminComponent/AdminActionButton";
import TableAdminRows from "../_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "../_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";

interface ContactRowProps {
  custom_index: number;
  name: string;
  contact_number: string;
  email: string;
  subject: string;
  message: string;
  type: string;
  status: string;
  id: string;
  shop_name: string;
}

interface ContactEnquiryTableProps {
  allData: ContactRowProps[] | null;
  loading: boolean;
  fullResponse: unknown;
}

const FundrequestHeader = [
  { label: "sr.no", width: "w-[50px]" },
  { label: "Name" },
  { label: "contact Number" },
  { label: "Email ID" },
  { label: "Subject" },
  { label: "Message" },
  { label: "type" },
  { label: "Status" },
  { label: "Action" },
];

const ContactEnquiryTable = () => {
  const router = useRouter();
  const { allData, loading, fullResponse } = useAdminGetData({
    URL: "admin_web/contact/enquiry/",
    payload: {
      status_filter: "NEW",
    },
  }) as ContactEnquiryTableProps;

  const ContactEnquiryRows = useMemo(() => {
    return allData?.map((data) => {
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
        <Status
          key={data?.custom_index}
          status={data?.status?.replace(/\s+/g, "").toUpperCase()}
        />,
        <div
          className="flex justify-center items-center "
          key={data?.custom_index}
        >
          <AdminActionButton
            key={data?.custom_index}
            onEdit={true}
            ClickEdit={() => {
              router.push(`admin-web/contact/${data?.id}`);
            }}
          />
        </div>,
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
              totalHeaders={FundrequestHeader.length}
            />
          ))}
        </tr>
      );
    });
  }, [allData]);

  return (
    <>
      <div className="overflow-auto h-full horizontal-scroll relative">
        <div className="w-full h-full shadow-lg relative">
          <TableBodyWrapperAdmin
            clsName="!h-full"
            loader={loading}
            dataLength={allData?.length || 0}
            hsnHeader={FundrequestHeader as headerAdminProps[]}
          >
            {ContactEnquiryRows}
          </TableBodyWrapperAdmin>
        </div>
      </div>

      {allData && allData?.length >= 0 && (
        <div className="flex justify-between items-center border-x-0 border-t border-lineColor px-2 md:px-3 py-1 bg-white">
          <div className="sm:block sm:opacity-100 text-start hidden">
            <p className="text-font14 font-normal text-textColor py-2">
              Showing {allData?.length} of{" "}
              {
                (fullResponse as unknown as { data: { total_items: number } })
                  ?.data?.total_items
              }
            </p>
          </div>
          {((fullResponse as unknown as { data: { total_items: number } })?.data
            ?.total_items || 0) > 5 && (
            <div className="flex justify-end items-center gap-2 min-h-[37px]">
              <button
                type="button"
                className="cursor-pointer font-semibold capitalize text-redColor inline-flex underline-offset-2 underline"
                onClick={() => {
                  router.push("/admin-web/contact");
                }}
              >
                view all
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default ContactEnquiryTable;
