"use client";
import React, { useMemo } from "react";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { FaGripLines } from "react-icons/fa6";
import { useRouter } from "next/navigation";
import TableRows from "../_DistComponents/distributorlayouts/distributortable/TableRows";
import TableBodyWrapperDistributor, { headerProps } from "../_DistComponents/distributorlayouts/distributortable/TableBodyWrapperDistributor";
import ActionDistributorDropDown from "../_DistComponents/distributorlayouts/distributortable/dropDowns/ActionDistributorDropDown";

interface RowData {
  custom_index: string;
  user_details: {
    pud_unique_id: string;
  };
  user: {
    id: string;
    name: string;
    user_category: string;
    contact_no: string;
    email: string;
  };
}

interface Props {
  allData: RowData[];
  loading: boolean;
  setTopUpUSer: React.Dispatch<React.SetStateAction<RowData>>;
  setTopUpModal: React.Dispatch<React.SetStateAction<boolean>>;
}

const downlineTableHeader = [
  { label: "id ", width: "w-[50px]" },
  { label: "Downline ID" },
  { label: "Downline Name" },
  { label: "Downline Category" },
  { label: "Downline Contact" },
  { label: "Downline Email" },
  { label: "Action", width: "w-[50px]" },
];

const DownlineTable = ({
  allData,
  loading,
  setTopUpUSer,
  setTopUpModal,
}: Props) => {
  const router = useRouter();

  const LicRows = useMemo(() => {
    return allData.map((data: RowData, index: number) => {
      const rowValues = [
        data?.custom_index,
        data?.user_details?.pud_unique_id,
        data?.user?.name,
        data?.user?.user_category,
        data?.user?.contact_no,
        data?.user?.email,
        <ActionDistributorDropDown
          key={data?.custom_index}
          index={index}
          dataSize={allData.length}
          handelViewClick={() => {
            router.push(
              `/distributor-downline/user_view?dh_id=${data?.user?.id}`
            );
          }}
          handelUpdateValue="top up"
          handelUpdateClick={() => {
            setTopUpUSer(data);
            setTopUpModal(true);
          }}
        />,
      ];
      return (
        <tr
          key={data?.custom_index}
          className="!border-b border-grayBorder whitespace-nowrap  hover:bg-tableHover"
        >
          {rowValues.map((item: string | React.ReactNode, index: number) => (
            <TableRows
              key={index}
              cell={item}
              thIndex={index}
              totalHeaders={downlineTableHeader.length}
            />
          ))}
        </tr>
      );
    });
  }, [allData]);

  return (
    <TableBodyWrapperDistributor
      loader={loading}
      dataLength={allData.length}
      hsnHeader={downlineTableHeader as headerProps[]}
    >
      {LicRows}
    </TableBodyWrapperDistributor>
  );
};

export default DownlineTable;
// <table className="border-collapse divide-y divide-gray-200 relative w-full">
//   <thead className="sticky -top-[2px] inset-x-0 bg-white z-[1] border-y border-border">
//     <tr className="border-y border-border uppercase whitespace-nowrap *:py-2 *:!text-sm *:font-medium lg:!font-semibold bg-[--light-bg]">
//       <th className=" text-start font-semibold  px-6 !w-[50px]  ">Sr No</th>
//       <th className=" px-6 text-start font-semibold  ">Downline ID</th>
//       <th className=" px-6 text-start font-semibold  ">Downline Name</th>
//       <th className=" px-6 text-start font-semibold  ">
//         Downline Category
//       </th>
//       <th className=" px-6 text-start font-semibold  ">Downline Contact</th>
//       <th className=" px-6 text-start font-semibold  ">Downline Email</th>
//       <th className="border border-border py-1  text-start text-sm font-semibold px-3 w-[50px]">
//         Action
//       </th>
//     </tr>
//   </thead>
//   <TableBodyWrapper loading={loading} allData={allData}>
//     {allData?.map((data) => (
//       <tr
//         key={data?.user?.id}
//         className="hover:bg-gray-100 !border-b border-border whitespace-nowrap *:px-6 *:py-2 *:text-sm *:text-gray-700"
//       >
//         <td>{data?.custom_index}</td>
//         <td className="">{data?.user_details?.pud_unique_id}</td>
//         <td className="font-medium capitalize">{data?.user?.name}</td>
//         <td className="capitalize">{data?.user?.user_category}</td>
//         <td>{data?.user?.contact_no}</td>
//         <td>{data?.user?.email}</td>
//         <td className="border-l !px-3">
//           <div className="flex justify-center items-center ">
//             <DropdownMenu>
//               <DropdownMenuTrigger className="focus:outline-none">
//                 <div className="rounded-full  flex justify-center items-center cursor-pointer">
//                   <FaGripLines className="text-font16 text-center font-bold flex justify-center text-[--darkBlue]" />
//                 </div>
//               </DropdownMenuTrigger>
//               <DropdownMenuContent
//                 align="end"
//                 className="border-border !w-[100px]"
//               >
//                 <DropdownMenuItem
//                   onClick={() => {
//                     router.push(
//                       `/distributor-downline/view_downline?dh_id=${data?.user?.id}`
//                     );
//                   }}
//                 >
//                   View
//                 </DropdownMenuItem>
//                 {/* <DropdownMenuItem>Edit</DropdownMenuItem>
//                 <DropdownMenuItem>Delete</DropdownMenuItem> */}
//               </DropdownMenuContent>
//             </DropdownMenu>
//           </div>
//         </td>
//       </tr>
//     ))}
//   </TableBodyWrapper>
// </table>
