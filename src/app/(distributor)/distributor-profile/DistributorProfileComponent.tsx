import Image from "next/image";
import React from "react";
import { useSearchParams } from "next/navigation";
import profileImage from "@/img/profileImage.jpg";
import certificate from "@/img/certificate.png";
import useDistributorGetData from "@/hooks/DistributorHooks/useDistributorGetData";

interface Props {
  user: {
    id: string;
    name: string;
    user_category: string;
    contact_no: string;
    email: string;
    unique_id: string;
  };
  user_details: {
    shop_name: string;
    address: string;
    gst_no: string;
    gst_type: string;
    unique_id: string;
    dst_rtl_image: string;
  };
}

const DistributorProfileComponent = () => {
  const search = useSearchParams();

  const [activeTab, setActiveTab] = React.useState("profile");

  const { allData: partnerDataById }: { allData: Props[] } =
    useDistributorGetData({
      URL: "admin_hub/users/user/",
      payload: {
        page_number: 1,
        page_size: 10,
        request_user_id: search?.get("user_id") as string,
      },
      refresh: search?.get("user_id") as string,
    });

  return (
    <>
      <div className="grid md:grid-cols-3 divide-x divide-grayBorder h-full overflow-y-auto md:overflow-hidden">
        <div className="col-span-1 ">
          <div className="p-4 gap-5 flex justify-center items-center">
            <div className="w-[150px] h-[150px] ">
              <Image
                src={
                  partnerDataById[0]?.user_details?.dst_rtl_image ??
                  profileImage
                }
                width={200}
                height={200}
                alt=""
                className=" object-cover w-full h-full border-8 border-grayBorder"
                unoptimized
              />
            </div>
            <div>
              <p className="text-font20 font-semibold">
                {partnerDataById[0]?.user?.name}
              </p>
              <p className="text-font14">
                Partner ID:{" "}
                <span className="font-semibold">
                  {partnerDataById[0]?.user?.unique_id}
                </span>
              </p>
            </div>
          </div>

          <div className="w-full grid grid-cols-2 text-center ">
            <p
              onClick={() => setActiveTab("profile")}
              className={`p-2 border-y border-grayBorder cursor-pointer hover:bg-redColor hover:text-white ${
                activeTab === "profile"
                  ? "bg-redColor text-white"
                  : "text-redColor"
              }`}
            >
              {partnerDataById[0]?.user?.user_category} Information
            </p>
            <p
              onClick={() => setActiveTab("company")}
              className={`p-2 border-y border-grayBorder cursor-pointer hover:bg-redColor hover:text-white ${
                activeTab === "company"
                  ? "bg-redColor text-white"
                  : "text-redColor"
              }`}
            >
              Company Information
            </p>
          </div>

          <div>
            {activeTab === "profile" ? (
              <div className="space-y-3 p-3">
                <div>
                  <h1 className="font-normal text-font14">Name</h1>
                  <p className=" font-semibold text-font16">
                    {partnerDataById[0]?.user?.name}
                  </p>
                </div>
                <div>
                  <h1 className="font-normal text-font14">Contact Number</h1>
                  <p className=" font-semibold text-font16">
                    {" "}
                    {partnerDataById[0]?.user?.contact_no}
                  </p>
                </div>
                <div>
                  <h1 className="font-normal text-font14">Email ID</h1>
                  <p className=" font-semibold text-font16">
                    {partnerDataById[0]?.user?.email}
                  </p>
                </div>
                <div>
                  <h1 className="font-normal text-font14">Role name</h1>
                  <p className=" font-semibold text-font16">
                    {partnerDataById[0]?.user?.user_category}
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-3 p-3">
                <div>
                  <h1 className="font-normal text-font14">Company Name</h1>
                  <p className=" font-semibold text-font16">
                    {partnerDataById[0]?.user_details?.shop_name
                      ? partnerDataById[0]?.user_details?.shop_name
                      : "-"}
                  </p>
                </div>
                <div>
                  <h1 className="font-normal text-font14">Address</h1>
                  <p className=" font-semibold text-font16">
                    {partnerDataById[0]?.user_details?.address
                      ? partnerDataById[0]?.user_details?.address
                      : "-"}
                  </p>
                </div>
                <div>
                  <h1 className="font-normal text-font14">GST Number</h1>
                  <p className=" font-semibold text-font16">
                    {partnerDataById[0]?.user_details?.gst_no
                      ? partnerDataById[0]?.user_details?.gst_no
                      : "-"}
                  </p>
                </div>
                <div>
                  <h1 className="font-normal text-font14">GST type</h1>
                  <p className=" font-semibold text-font16">
                    {partnerDataById[0]?.user_details?.gst_type
                      ? partnerDataById[0]?.user_details?.gst_type
                      : "-"}{" "}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="col-span-2 h-full md:overflow-hidden">
          <h1 className=" p-3 border-y border-grayBorder bg-tableHover">
            Certificate
          </h1>
          <div className="flex flex-col gap-3 justify-center items-center md:h-[calc(100%-50px)] overflow-y-auto p-3">
            <div className="max-w-[600px] max-h-[600px] border-2 border-grayBorder">
              <Image
                src={
                  partnerDataById[0]?.user_details?.dst_rtl_image ?? certificate
                }
                width={1000}
                height={1000}
                alt=""
                className=" object-cover w-full h-full"
              />
            </div>
            <button type="button" className="btn-red">
              Print Certificate
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default DistributorProfileComponent;
