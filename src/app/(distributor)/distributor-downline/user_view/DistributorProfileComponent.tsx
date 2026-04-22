import Image from "next/image";
import React from "react";
import profileImage from "@/img/profileImage.jpg";
import { useSearchParams } from "next/navigation";
import useDistributorGetData from "@/hooks/DistributorHooks/useDistributorGetData";

interface Props {
  user: {
    id: string;
    name: string;
    user_category: string;
    contact_no: string;
    email: string;
    unique_id: string;
    profile_image: string;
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

  const { allData: partnerDataById }: { allData: Props[] } =
    useDistributorGetData({
      URL: "admin_hub/users/user/",
      payload: {
        page_number: 1,
        page_size: 10,
        request_user_id: search?.get("dh_id") as string,
      },
      refresh: search?.get("dh_id") as string,
    });
  return (
    <>
      <div className="grid md:grid-cols-3 divide-x divide-grayBorder h-[calc(100%-50px)] overflow-y-auto">
        <div className="flex justify-center items-center p-3">
          <div className="flex flex-col items-center gap-3">
            <div className="w-[300px] h-[300px] border-8 border-grayBorder">
              <Image
                src={partnerDataById[0]?.user?.profile_image ?? profileImage}
                width={200}
                height={200}
                alt=""
                className=" object-contain w-full h-full"
                unoptimized
              />
            </div>
            <div className="flex justify-center items-center flex-col gap-1">
              <h1 className=" font-bold text-font20">
                {partnerDataById[0]?.user?.name}
              </h1>
              <p className="text-font16">{partnerDataById[0]?.user?.email}</p>
              <p className="text-font14">
                Partner ID:{" "}
                <span className="font-bold">
                  {partnerDataById[0]?.user?.unique_id}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Personal Information */}
        <div className="">
          <h1 className="font-semibold border-y border-grayBorder p-3 uppercase">
            {partnerDataById[0]?.user?.user_category} Information
          </h1>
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
        </div>

        {/* Company Information */}
        <div className="">
          <h1 className=" font-semibold border-y border-grayBorder p-3 uppercase">
            Company Information
          </h1>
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
        </div>
      </div>

      {/* <div className="h-[100px] w-full bg-[url('/retailer/retailer-profile.png')] bg-center bg-cover flex justify-between bg-no-repeat md:p-2 lg:p-3">
        <div className="flex flex-col justify-around text-white">
          <div>
            <h1 className=" font-semibold">{partnerDataById[0]?.user?.name}</h1>
            <p className="text-[12px]">{partnerDataById[0]?.user?.email}</p>
          </div>
          {/* <div className="flex justify-start items-center *:px-3 *:btn-blue-sm gap-2">
            <button>INACTIVATE</button>
            <button>EDIT</button>
          </div> *
        </div>
        <div className=" h-[100%] w-[100px] p-1 ">
          <Image
            src={Avatar}
            width={200}
            height={200}
            alt=""
            className=" object-contain max-w-full max-h-full"
          />
        </div>
      </div>
      <div className="lg:h-[calc(100%-100px)] pb-5 grid lg:grid-cols-3 divide-y lg:divide-x">
        <div className="w-full lg:h-full p-5">
          <Image
            src={Certificate}
            width={1200}
            height={1200}
            alt=""
            className="object-contain max-w-full max-h-full"
          />
          <div className="flex justify-center items-center mt-5">
            <button className="btn-blue">Print Certificate</button>
          </div>
        </div>
      </div> */}
    </>
  );
};

export default DistributorProfileComponent;
