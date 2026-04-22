import { useRouter } from "next/navigation";
import { useMemo } from "react";
import AdminActionButton from "../_AdminComponent/AdminActionButton";
import TableAdminRows from "../_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "../_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";
import AdminSwitchToggleButton from "../_AdminComponent/AdminSwitchToggleButton";

interface OtherChargeData {
  oc_id: string;
  oc_name: string;
  minimum: string;
  maximum: string;
  charge_type: string;
  user_charges: {
    charge: string;
    charge_type: string;
  }[];
  hsn_sac_code: string;
  is_deactive: boolean;
  custom_index: number;
  source_of_charge: string;
}
interface OtherChargeTableProps {
  allData: OtherChargeData[];
  loading: boolean;
  setAllData: React.Dispatch<
    React.SetStateAction<Record<string, string | boolean>[]>
  >;
  setOcDeleteModel: React.Dispatch<React.SetStateAction<boolean>>;
  setOcId: React.Dispatch<React.SetStateAction<string>>;
}

const otherChargeHeaders = [
  { label: "sr.no", width: "50px" },
  { label: "oc name" },
  // { label: "minimum" },
  // { label: "maximum" },
  { label: "charge type" },
  { label: "charge" },
  { label: "hsn / sac" },
  { label: "source" },
  { label: "status", width: "120px", align: "!text-center" },
  { label: "action", width: "80px" },
];

const OtherChargeTable = ({
  allData,
  loading,
  setAllData,
  setOcDeleteModel,
  setOcId,
}: OtherChargeTableProps) => {
  const router = useRouter();
  const OtherChargeRows = useMemo(() => {
    return allData.map((data: OtherChargeData) => {
      const rowValues = [
        data.custom_index,
        data.oc_name,
        // data.minimum,
        // data.maximum,

        data.user_charges && data.user_charges[0]?.charge_type === "is_percent"
          ? "Percentage"
          : "Fixed",
        data.user_charges && data.user_charges[0]?.charge,
        data.hsn_sac_code,
        <p key={data.custom_index} className="uppercase">
          {data.source_of_charge === "super_admin" ? "Tcpl" : "Self"}
        </p>,
        <div
          key={data?.custom_index}
          className="flex items-center justify-center w-full"
        >
          <AdminSwitchToggleButton
            key={data.oc_id}
            id={data.oc_id}
            idKey="oc_id"
            url="admin_hub/other/charges/wallet/"
            isdeactive={data.is_deactive}
            setData={setAllData}
            is_off={data.source_of_charge === "super_admin"}
          />
        </div>,
        <div
          key={data?.custom_index}
          className="flex items-center justify-center w-full"
        >
          <AdminActionButton
            key={data?.custom_index}
            onEdit={true}
            ClickEdit={
              data.source_of_charge === "self"
                ? () => {
                    router.push(`/admin-othercharge/${data.oc_id}`);
                  }
                : undefined
            }
            setDeleteBtn={
              data.source_of_charge === "self"
                ? () => {
                    setOcId(data.oc_id);
                    setOcDeleteModel(true);
                  }
                : undefined
            }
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
              totalHeaders={otherChargeHeaders.length}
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
        hsnHeader={otherChargeHeaders as headerAdminProps[]}
      >
        {OtherChargeRows}
      </TableBodyWrapperAdmin>
    </>
  );
};

export default OtherChargeTable;
