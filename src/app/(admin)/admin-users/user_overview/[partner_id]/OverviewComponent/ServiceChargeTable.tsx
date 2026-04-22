// import Switchbutton from "@/app/(admin)/_AdminComponents/adminLayouts/table/Switchbutton";
import TableAdminRows from "@/app/(admin)/_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "@/app/(admin)/_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";
import AdminSwitchToggleButton from "@/app/(admin)/_AdminComponent/AdminSwitchToggleButton";
import { useParams } from "next/navigation";
import React, { useMemo } from "react";

interface serviceData {
  custom_index: number;
  service_name: string;
  provider_name: string;
  hsn_sac_code: string;
  tax_rate: string;
  charges: Record<string, string>[];
  is_user_service_provider: boolean;
  sp_id: number | string | null;
}

interface serviceTableProps {
  allData: serviceData[];
  loading: boolean;
  setAllData: React.Dispatch<
    React.SetStateAction<Record<string, string | boolean>[]>
  >;
  setChargesModel: React.Dispatch<React.SetStateAction<boolean>>;
  setChargesModelItem: React.Dispatch<
    React.SetStateAction<Record<string, string>[]>
  >;
}

const ServiceChargeTable = ({
  allData,
  loading,
  setAllData,
  setChargesModel,
  setChargesModelItem,
}: serviceTableProps) => {
  const params = useParams();

  const ServiceChargeHeader = [
    { label: "sr.no", width: "w-[50px]" },
    { label: "Service Name" },
    { label: "Service Provider name" },
    { label: "hsn / sac" },
    { label: "Charges" },
    { label: "on / off", width: "w-[95px]" },
  ];

  const ServiceRows = useMemo(() => {
    return allData.map((data: serviceData) => {
      const rowValues = [
        data?.custom_index,
        data?.service_name,
        data?.provider_name,
        data?.hsn_sac_code + data?.tax_rate,
        <div
          key={data.sp_id}
          className="cursor-pointer text-redColor underline underline-offset-2 uppercase"
          onClick={() => {
            setChargesModelItem(data?.charges);
            setChargesModel(true);
          }}
        >
          view charges
        </div>,
        <AdminSwitchToggleButton
          id={String(data?.sp_id)}
          url="admin_hub/users/service-charges/"
          isdeactive={data.is_user_service_provider}
          setData={setAllData}
          key={data.sp_id}
          idKey="sp_id"
          userId={String(params?.partner_id)}
          spId={String(data?.sp_id)}
        />,
      ];
      return (
        <tr
          key={data?.custom_index}
          className="!border-b border-grayBorder whitespace-nowrap  hover:bg-tableHover"
        >
          {rowValues.map((item: string | React.ReactNode, index: number) => (
            <TableAdminRows
              key={index}
              cell={item}
              thIndex={index}
              totalHeaders={ServiceChargeHeader.length}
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
        hsnHeader={ServiceChargeHeader as headerAdminProps[]}
        clsName="md:!h-[calc(100%-100px)]"
      >
        {ServiceRows}
      </TableBodyWrapperAdmin>
    </>
  );
};

export default ServiceChargeTable;
