import Image from "next/image";
import React, { useMemo } from "react";
import AdminActionButton from "../../_AdminComponent/AdminActionButton";
import TableAdminRows from "../../_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, {
  headerAdminProps,
} from "../../_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";
import AdminSwitchToggleButton from "../../_AdminComponent/AdminSwitchToggleButton";

const bannerHeader = [
  { label: "Sr no", width: "50px" },
  { label: "Image", },
  { label: "Title" },
  { label: "Description" },
  //   { label: "Status" },
  { label: "On / Off", width: "120px", align: "!text-center" },
  { label: "Action", width: "80px" },
];

interface BannerData {
  banner_id: string;
  banner_image: string;
  banner_title: string;
  banner_type: string;
  banner_description: string;
  banner_status: string;
  custom_index: number;
  is_deactive: boolean;
}

interface BannerTableProps {
  allData: BannerData[];
  loading: boolean;
  setAllData: React.Dispatch<
    React.SetStateAction<Record<string, string | boolean>[]>
  >;
  setBannerModal: React.Dispatch<React.SetStateAction<boolean>>;
  setBannerItem: React.Dispatch<
    React.SetStateAction<{
      banner_id: string;
      banner_image: string;
      banner_title: string;
      banner_type: string;
      banner_description: string;
      banner_status: string;
      custom_index: number;
      is_deactive: boolean;
    } | null>
  >;
  deleteModel: boolean;
  setDeleteModal: React.Dispatch<React.SetStateAction<boolean>>;
}

const BannerTable = ({
  allData,
  loading,
  setAllData,
  setBannerModal,
  setBannerItem,
  setDeleteModal,
}: BannerTableProps) => {
  // const [bannerItem, setBannerItem] = useState<BannerData | null>(null);
  // const [bannerModal, setBannerModal] = useState(false);
  // const [bannerId, setBannerId] = useState<number>(0);

  const BannerRows = useMemo(() => {
    return allData.map((data: BannerData) => {
      const rowValues = [
        data.custom_index,
        <div className="relative" key={data.banner_id}>
          <Image
            src={`${data.banner_image}`}
            width={100}
            height={100}
            alt=""
            className="w-[150px] max-h-[50px]"
          />
        </div>,
        data.banner_title,
        data?.banner_description?.length > 60
          ? data.banner_description.slice(0, 60) + "..."
          : data.banner_description,
        // <Status
        //   key={data?.banner_id}
        //   inactive={data?.is_deactive}
        //   status={data?.banner_status}
        // />,
        <div key={data?.banner_id} className="flex items-center justify-center">
          <AdminSwitchToggleButton
            key={data?.banner_id}
            id={data?.banner_id}
            idKey="banner_id"
            isdeactive={data?.is_deactive}
            url="admin_web/banner/"
            setData={setAllData}
          />
        </div>,
        // <div
        //   className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor text-end"
        //   key={data?.banner_id}
        // >
        <AdminActionButton
          key={data?.banner_id}
          onDelete={true}
          onEdit={true}
          setDeleteBtn={() => {
            setDeleteModal(true);
            setBannerItem(data);
          }}
          ClickEdit={() => {
            setBannerModal(true);
            setBannerItem(data);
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

export default BannerTable;
