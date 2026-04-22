import React, { useMemo } from "react";

import AdminActionButton from "@/app/(admin)/_AdminComponent/AdminActionButton";
import TableAdminRows from "@/app/(admin)/_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "@/app/(admin)/_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";
import AdminSwitchToggleButton from "@/app/(admin)/_AdminComponent/AdminSwitchToggleButton";
// import BannerModal from "./BannerModal";

const serviceGroupHeader = [
  { label: "sr.no", width: "50px" },
  { label: "title" },
  { label: "description" },
  { label: "on / off", width: "120px", align: "!text-center" },
  { label: "action", width: "80px" },
];

interface ServiceGroupItem {
  service_group_id: string;
  service_group_title: string;
  service_group_description: string;
  custom_index?: number;
  is_deactive?: boolean;
}

interface ServiceGroupTableProps {
  allData: ServiceGroupItem[];
  loading: boolean;
  setAllData: React.Dispatch<
    React.SetStateAction<Record<string, string | boolean>[]>
  >;
  setBannerModal: React.Dispatch<React.SetStateAction<boolean>>;
  setDeleteModal: React.Dispatch<React.SetStateAction<boolean>>;
  setServiceGroupItem: React.Dispatch<React.SetStateAction<ServiceGroupItem>>;
}

const ServiceGroupTable = ({
  allData,
  loading,
  setAllData,
  setBannerModal,
  setDeleteModal,
  setServiceGroupItem,
}: ServiceGroupTableProps) => {
  const BannerRows = useMemo(() => {
    return allData.map((data) => {
      const rowValues = [
        data.custom_index,
        data.service_group_title,
        data?.service_group_description?.length > 60
          ? data.service_group_description.slice(0, 60) + "..."
          : data.service_group_description,
        <div key={data.service_group_id} className="flex items-center justify-center">
          <AdminSwitchToggleButton
            id={data.service_group_id}
            idKey="service_group_id"
            url="admin_web/service/group/"
            isdeactive={data.is_deactive || false}
            setData={setAllData}
            key={data.custom_index}
          />
        </div>,
        <AdminActionButton
          key={data?.service_group_id}
          onDelete={true}
          onEdit={true}
          setDeleteBtn={() => {
            setDeleteModal(true);
            setServiceGroupItem(
              data as unknown as {
                service_group_id: string;
                service_group_title: string;
                service_group_description: string;
                // is_deactive: boolean;
                // custom_index: number;
              }
            );
          }}
          ClickEdit={() => {
            setBannerModal(true);
            setServiceGroupItem(
              data as unknown as {
                service_group_id: string;
                service_group_title: string;
                service_group_description: string;
                // is_deactive: boolean;
                // custom_index: number;
              }
            );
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
              totalHeaders={serviceGroupHeader.length}
            />
          ))}
        </tr>
      );
    });
  }, [allData]);

  //   const renderRow = (item: BannerClient, index: number) => (
  //     <tr
  //       key={index}
  //       className="border-collapse hover:bg-grayColor/80 border-b border-lineColor"
  //     >
  //       <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
  //         {item.srNo}
  //       </td>
  //       <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
  //         <div className="relative">
  //           <Image
  //             src={bannerImg}
  //             width={0}
  //             height={0}
  //             alt="bannerImg"
  //             className="max-w-[100px]"
  //           />
  //         </div>
  //       </td>
  //       <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
  //         {item.title}
  //       </td>
  //       <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
  //         {item.bannerType}
  //       </td>
  //       <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
  //         {item.description}
  //       </td>
  //       <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
  //         <Status active={true} status="active" />
  //       </td>
  //       <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
  //         <SwitchToggle
  //           IsDeActive={active}
  //           toggleClick={() => setActive(!active)}
  //         />
  //       </td>
  //       <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor text-end">
  //         <ActionButton
  //           onDelete={true}
  //           onEdit={true}
  //           setDeleteBtn={() => {
  //             setDeleteModel(true);
  //           }}
  //         />
  //       </td>
  //     </tr>
  //   );

  return (
    <>
      <TableBodyWrapperAdmin
        loader={loading}
        dataLength={allData.length}
        hsnHeader={serviceGroupHeader as headerAdminProps[]}
      >
        {BannerRows}
      </TableBodyWrapperAdmin>
    </>
  );
};

export default ServiceGroupTable;
