import Image from "next/image";
import React, { useMemo } from "react";
import AdminActionButton from "../../_AdminComponent/AdminActionButton";
import TableAdminRows from "../../_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "../../_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";
import AdminSwitchToggleButton from "../../_AdminComponent/AdminSwitchToggleButton";
// import BannerModal from "./BannerModal";

const bannerHeader = [
  { label: "sr.no", width: "50px" },
  { label: "Logo" },
  { label: "Partner Name" },
  { label: "Description" },
  { label: "on / off", width: "120px", align: "!text-center" },
  { label: "action", width: "80px" },
];

interface PartnerItem {
  partners_id: string;
  partners_name: string;
  partners_logo_image: string;
  partners_description: string;
  is_deactive: boolean;
  custom_index: number;
}

interface PartnerTableProps {
  allData: PartnerItem[];
  loading: boolean;
  setAllData: React.Dispatch<
    React.SetStateAction<Record<string, string | boolean>[]>
  >;
  setBannerModal: React.Dispatch<React.SetStateAction<boolean>>;
  setPartnerItem: React.Dispatch<React.SetStateAction<PartnerItem>>;
  setDeleteModal: React.Dispatch<React.SetStateAction<boolean>>;
}

const PartnerTable = ({
  allData,
  loading,
  setAllData,
  setBannerModal,
  setPartnerItem,
  setDeleteModal,
}: PartnerTableProps) => {
  const BannerRows = useMemo(() => {
    return allData.map((data) => {
      const rowValues = [
        data.custom_index,
        <div className="relative" key={data.partners_id}>
          <Image
            src={`${data.partners_logo_image}`}
            width={100}
            height={100}
            alt=""
            className="w-[100px] max-h-[30px]"
          />
        </div>,
        data.partners_name,
        data?.partners_description?.length > 60
          ? data.partners_description.slice(0, 60) + "..."
          : data.partners_description,
        <div
          key={data?.partners_id}
          className="flex items-center justify-center"
        >
          <AdminSwitchToggleButton
            key={data?.partners_id}
            id={data?.partners_id}
            idKey="partners_id"
            isdeactive={data?.is_deactive}
            url="admin_web/partner/"
            setData={setAllData}
          />
        </div>,
        // <div
        //   className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor text-end"
        //   key={data?.partners_id}
        // >
        <AdminActionButton
          key={data?.partners_id}
          onDelete={true}
          onEdit={true}
          setDeleteBtn={() => {
            setDeleteModal(true);
            setPartnerItem(
              data as unknown as {
                partners_id: string;
                partners_name: string;
                partners_logo_image: string;
                partners_description: string;
                is_deactive: boolean;
                custom_index: number;
              }
            );
          }}
          ClickEdit={() => {
            setBannerModal(true);
            setPartnerItem(
              data as unknown as {
                partners_id: string;
                partners_name: string;
                partners_logo_image: string;
                partners_description: string;
                is_deactive: boolean;
                custom_index: number;
              }
            );
          }}
        />,
        // </div>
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
        hsnHeader={bannerHeader as headerAdminProps[]}
      >
        {BannerRows}
      </TableBodyWrapperAdmin>
    </>
  );
};

export default PartnerTable;
