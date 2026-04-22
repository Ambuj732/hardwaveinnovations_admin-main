import React, { useMemo } from "react";
import AdminActionButton from "../../_AdminComponent/AdminActionButton";
import TableAdminRows from "../../_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "../../_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";
import AdminSwitchToggleButton from "../../_AdminComponent/AdminSwitchToggleButton";

interface ServiceData {
  hsnsac_id: number;
  custom_index: number;
  service_name: string;
  description: string;
  service_id: number;
  is_deactive: boolean;
}

interface ServiceTableProps {
  allData: ServiceData[];
  setAllData: React.Dispatch<
    React.SetStateAction<Record<string, string | boolean>[]>
  >;
  loading: boolean;
  setServiceModal: React.Dispatch<React.SetStateAction<boolean>>;
  setServiceItem: React.Dispatch<React.SetStateAction<ServiceData>>;
}

const serviceHeader = [
  { label: "sr.no", width: "50px" },
  { label: "Service Name" },
  { label: "Notes" },
  { label: "on / off", width: "120px", align: "!text-center" },
  { label: "action", width: "80px" },
];

const ServiceTable = ({
  allData,
  setAllData,
  loading,
  setServiceModal,
  setServiceItem,
}: ServiceTableProps) => {
  const BannerRows = useMemo(() => {
    return allData.map((data) => {
      const rowValues = [
        data.custom_index,
        data.service_name,
        data?.description?.length > 60
          ? data.description.slice(0, 60) + "..."
          : data.description,
        <div key={data?.service_id} className="flex items-center justify-center">
          <AdminSwitchToggleButton
            key={data?.service_id}
            id={data.service_id as unknown as string}
            idKey="an_id"
            isdeactive={data?.is_deactive}
            url="admin_hub/master/service/"
            setData={setAllData}
          />
        </div>,
        <div key={data?.service_id} className="flex items-center justify-center">
          <AdminActionButton
            key={data?.service_id}
            onEdit={true}
            ClickEdit={() => {
              setServiceModal(true);
              setServiceItem(data);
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
              totalHeaders={serviceHeader.length}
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
        hsnHeader={serviceHeader as headerAdminProps[]}
      >
        {BannerRows}
      </TableBodyWrapperAdmin>
    </>
  );
};

export default ServiceTable;
