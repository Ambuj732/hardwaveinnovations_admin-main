"use client";
import NoData from "@/app/(admin)/_AdminComponent/adminLayout/nodata/NoData";
import TableAdminRows from "@/app/(admin)/_AdminComponent/adminLayout/table/TableAdminRows";
import TableHeader from "@/app/(admin)/_AdminComponent/adminLayout/table/TableHeader";
import MainLoader from "@/component/global/MainLoader";
import useAdminGetData from "@/hooks/AdminHooks/useAdminGetData";
import { useParams } from "next/navigation";
import React from "react";
import { AiOutlineCloseCircle } from "react-icons/ai";
import { useLocalStorage } from "usehooks-ts";
interface Props {
  model: boolean;
  setModel: React.Dispatch<React.SetStateAction<boolean>>;
  rateType: string;
}
const AdminChargeModal = ({ rateType, model, setModel }: Props) => {
  const [subService] = useLocalStorage("subService", false);

  const params = useParams();
  const viewChargeHeader = [
    { label: "Type" },
    { label: "Rate Type" },
    ...(rateType === "slabwise"
      ? [{ label: "Minimum" }, { label: "Maximum" }]
      : []),
    { label: "commission" },
  ];

  const {
    allData: updateServiceProviderData,
    loading,
  }: {
    allData: {
      to_us_charges: {
        charges_type: string;
        rate_type: string;
        minimum: string;
        maximum: string;
        rate: string;
      }[];
    }[];
    loading: boolean;
  } = useAdminGetData({
    URL: subService
      ? "admin_hub/master/sub/service-provider/"
      : "admin_hub/master/service-provider/",
    payload: { sp_id: params?.service_providers_update as string },
  });

  return (
    <>
      {model && (
        <div className=" overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative  w-full max-w-[600px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md">
              <div className="px-3 py-[10px] w-full bg-grayColor rounded-t-md border-b border-lineColor ">
                <div className="flex items-center justify-between">
                  <p className="text-textColor text-font15 font-semibold uppercase">
                    Admin Charge
                  </p>
                  <AiOutlineCloseCircle
                    className="text-redColor size-5 cursor-pointer"
                    onClick={() => setModel(false)}
                  />
                </div>
              </div>
              <div className="w-full">
                <div className="overflow-auto whitespace-nowrap h-full shadow-inner horizontal-scroll relative">
                  <table className="w-full border border-lineColor">
                    <thead className="w-full bg-TableHeader sticky top-0 z-10">
                      <tr>
                        <th className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-start">
                          index
                        </th>
                        {viewChargeHeader?.map((value, thIndex) => (
                          <TableHeader
                            key={thIndex}
                            value={value}
                            thIndex={thIndex}
                            totalHeaders={viewChargeHeader.length}
                            action={false}
                          />
                        ))}
                      </tr>
                    </thead>

                    <tbody>
                      {loading ? (
                        <tr>
                          <td colSpan={viewChargeHeader.length + 1}>
                            <div className="flex items-center justify-center h-[200px] w-full">
                              <MainLoader />
                            </div>
                          </td>
                        </tr>
                      ) : (
                        <>
                          {updateServiceProviderData?.length > 0 &&
                          updateServiceProviderData[0]?.to_us_charges?.length >
                            0 ? (
                            <>
                              {updateServiceProviderData[0]?.to_us_charges?.map(
                                (
                                  item: {
                                    charges_type: string;
                                    rate_type: string;
                                    minimum: string;
                                    maximum: string;
                                    rate: string;
                                  },
                                  index: number
                                ) => (
                                  <tr
                                    className="border-collapse hover:bg-grayColor/80 border-b border-lineColor"
                                    key={item.charges_type}
                                  >
                                    <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                                      {index}
                                    </td>
                                    {[
                                      item.charges_type,
                                      item.rate_type === "is_flat"
                                        ? "Fixed"
                                        : "Percentage",
                                      ...(rateType === "slabwise"
                                        ? [item.minimum, item.maximum]
                                        : []),
                                      item.rate_type === "is_flat"
                                        ? "₹" + item.rate
                                        : item.rate + "%",
                                    ].map((cell, cellIndex) => (
                                      <TableAdminRows
                                        key={cellIndex}
                                        cell={cell}
                                        thIndex={index}
                                        totalHeaders={viewChargeHeader.length}
                                      />
                                    ))}
                                  </tr>
                                )
                              )}
                            </>
                          ) : (
                            <>
                              <tr>
                                <td colSpan={viewChargeHeader.length + 1}>
                                  <div className="flex items-center justify-center h-[200px] w-full">
                                    <NoData />
                                  </div>
                                </td>
                              </tr>
                            </>
                          )}
                        </>
                      )}

                      {/* <tr className="border-collapse hover:bg-grayColor/80 border-b border-lineColor">
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          1
                        </td>
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          100.000
                        </td>
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          499.000
                        </td>
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          499.000
                        </td>{" "}
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          499.000
                        </td>{" "}
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          499.000
                        </td>
                      </tr> */}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminChargeModal;
