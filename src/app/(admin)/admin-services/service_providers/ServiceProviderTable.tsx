import React, { useMemo } from "react";
import AdminActionButton from "../../_AdminComponent/AdminActionButton";
import TableAdminRows from "../../_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "../../_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";
import AdminSwitchToggleButton from "../../_AdminComponent/AdminSwitchToggleButton";
import { useRouter } from "next/navigation";
import { useLocalStorage } from "usehooks-ts";
import ActionButton from "@/component/global/ActionButton";
import ActionDropDown from "@/component/global/ActionDropDown";

interface Props {
  allData: RowProps[];
  setAllData: React.Dispatch<
    React.SetStateAction<Record<string, string | boolean>[]>
  >;
  loading: boolean;
}

interface RowProps {
  custom_index: number;
  service_name: string;
  provider_name: string;
  hsn_sac_code: string;
  tds_rate: string;
  provider_label: string;
  is_deactive: boolean;
  sp_id: number;
  source_of_charge: string;
  sub_service_provider: Record<string, string>[];
  releted_id: number;
  is_self_config: boolean;
  charges_existing: string;
}

const serviceProviderHeader = [
  { label: "sr.no", width: "50px" },
  { label: "Service Provider name" },
  { label: "hsn / sac" },
  { label: "TDS rate (%)" },
  { label: "Label" },
  { label: "source" },
  { label: "charges exist" },
  { label: "on / off", width: "120px", align: "!text-center" },
  { label: "action", width: "80px", align: "!text-center" },
];

const ServiceProviderTable = ({ allData, setAllData, loading }: Props) => {
  const router = useRouter();
  const [{}, setServiceProviderName] = useLocalStorage(
    "serviceProviderName",
    ""
  );

  const handelUpdateClick = (id: number) => {
    router.push(`/admin-services/service_providers/${id}`);
  };

  const BannerRows = useMemo(() => {
    return allData.map((data: RowProps, index: number) => {
      const rowValues = [
        data.custom_index,
        data.provider_name,
        data.hsn_sac_code,
        data.tds_rate,
        data.provider_label,
        <p key={data.custom_index} className="uppercase">
          {data.source_of_charge === "super_admin" ? "Tcpl" : "Self"}
        </p>,
        data.charges_existing === "True" ? (
          <p key={data.custom_index} className="uppercase text-green-500">
            true
          </p>
        ) : data.charges_existing === "Partially True" ? (
          <p key={data.custom_index} className="uppercase text-yellow-500">
            Partially True
          </p>
        ) : (
          <p key={data.custom_index} className="uppercase text-red-500">
            false
          </p>
        ),
        <div key={data?.sp_id} className="flex items-center justify-center">
          <AdminSwitchToggleButton
            key={data?.sp_id}
            id={data.sp_id.toString()}
            idKey="sp_id"
            isdeactive={data?.is_deactive}
            url="admin_hub/master/service-provider/"
            setData={setAllData}
            is_off={data?.releted_id > 0 && !data?.is_self_config}
          />
        </div>,
        <div key={data?.sp_id} className="flex items-center justify-center">
          {/* <ActionButton
            key={data?.sp_id}
            ThreeDot={true}
            ExtraValue={"view subService"}
            OnEditClick={() => handelUpdateClick(data.sp_id)}
            handelViewClick={
              data.sub_service_provider && data.sub_service_provider.length > 0
                ? () => {
                    setServiceProviderName(data.provider_name);
                    router.push(
                      `/admin-services/service_providers/subServices/${data.sp_id}`
                    );
                  }
                : undefined
            }
          /> */}
          <ActionDropDown
            key={data?.sp_id}
            Edit={true}
            // Delete={true}
            handleEdit={() => handelUpdateClick(data.sp_id)}
            // handleDelete={() => handleDeleteButton(data?.fr_id)}
            handelViewClick={
              data.sub_service_provider && data.sub_service_provider.length > 0
                ? () => {
                    setServiceProviderName(data.provider_name);
                    router.push(
                      `/admin-services/service_providers/subServices/${data.sp_id}`
                    );
                  }
                : undefined
            }
            viewValue="view subService"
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
              totalHeaders={serviceProviderHeader.length}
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
        hsnHeader={serviceProviderHeader as headerAdminProps[]}
      >
        {BannerRows}
      </TableBodyWrapperAdmin>
    </>
  );
};

export default ServiceProviderTable;
