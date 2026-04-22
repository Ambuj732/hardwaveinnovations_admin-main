import AdminActionButton from "@/app/(admin)/_AdminComponent/AdminActionButton";
import TableAdminRows from "@/app/(admin)/_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "@/app/(admin)/_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";
import AdminSwitchToggleButton from "@/app/(admin)/_AdminComponent/AdminSwitchToggleButton";
import { useParams, useRouter } from "next/navigation";
import React, { useMemo } from "react";

// import BannerModal from "./BannerModal";

interface RowProps {
  custom_index: number;
  sp_id: string;
  is_deactive: boolean;
  payment_method?: string;
  card_type?: string;
  card_sub_type?: string;
  card_network?: string;
  provider_name?: string;
  recharge_type?: string;
  identifier_id?: string;
  identifier_json?: {
    operator_type?: string;
    ss_name?: string;
    payment_method?: string;
    card_type?: string;
    card_sub_type?: string;
    card_network?: string;
  };
  is_config?: boolean;
  charges_existing?: string;
}

interface Props {
  allData: RowProps[];
  loading: boolean;
  setAllData: React.Dispatch<
    React.SetStateAction<Record<string, string | boolean>[]>
  >;
}

const SubserviceTable = ({ allData, loading, setAllData }: Props) => {
  const params = useParams();
  const router = useRouter();

  const idParams = ["6", "7", "9", "10"];
  const toggleConfig = !idParams.includes(params.subService_id as string);

  const subServiceHeader = [
    { label: "sr.no", width: "50px" },
    ...(params.subService_id !== "74" && params.subService_id !== "11"
      ? [{ label: "category name" }]
      : []),

    ...(params.subService_id === "74"
      ? [
          { label: "payment method" },
          { label: "card type" },
          { label: "card sub type" },
          { label: "card network" },
        ]
      : []),
    ...(params.subService_id === "11"
      ? [{ label: "category name" }, { label: "operator type" }]
      : []),
    { label: "charges exist" },
    toggleConfig
      ? { label: "on / off", width: "120px", align: "!text-center" }
      : null,
    { label: "action", width: "80px", align: "!text-center" },
  ];

  const BannerRows = useMemo(() => {
    return allData.map((data) => {
      const rowValues = [
        data.custom_index,
        ...(params.subService_id !== "74" && params.subService_id !== "11"
          ? [data.provider_name ?? data?.provider_name]
          : []),
        ...(params.subService_id === "74"
          ? [
              data?.identifier_json?.payment_method,
              data?.identifier_json?.card_type,
              data?.identifier_json?.card_sub_type,
              data?.identifier_json?.card_network,
            ]
          : []),
        ...(params.subService_id === "11"
          ? [data.identifier_json?.ss_name, data.identifier_json?.operator_type]
          : []),
        data.charges_existing ? (
          <p key={data.custom_index} className="uppercase text-green-500">
            true
          </p>
        ) : (
          <p key={data.custom_index} className="uppercase text-red-500">
            false
          </p>
        ),

        toggleConfig ? (
          <div className="flex items-center justify-center">
            <AdminSwitchToggleButton
              key={data?.custom_index}
              id={data.identifier_id ? data.identifier_id : data.sp_id}
              idKey={`${data.identifier_id ? "identifier_id" : "sp_id"}`}
              isdeactive={data.is_deactive}
              url="admin_hub/master/service-provider/"
              setData={setAllData}
              {...(data.identifier_id && {
                extrakey: "sp_id",
                extraValue: data.sp_id,
              })}
              extraDeactive={true}
            />
          </div>
        ) : (
          <div>
            <p className="opacity-0"></p>
          </div>
        ),
        <div key={data?.custom_index} className="flex items-center justify-center">
          <AdminActionButton
            key={data?.custom_index}
            onEdit={true}
            ClickEdit={() => {
              localStorage.setItem("subService", "true");
              localStorage.setItem(
                "identifierId",
                data?.identifier_id as string
              );
              router.push(`/admin-services/service_providers/${data.sp_id}`);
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
              totalHeaders={subServiceHeader.length}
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
        hsnHeader={subServiceHeader as headerAdminProps[]}
      >
        {BannerRows}
      </TableBodyWrapperAdmin>
    </>
  );
};

export default SubserviceTable;
