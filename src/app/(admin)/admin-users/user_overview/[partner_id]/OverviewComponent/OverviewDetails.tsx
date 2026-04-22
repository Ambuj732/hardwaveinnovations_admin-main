"use client";
import { handleSessionBypass } from "@/apis/adminApis/SessionBypassApi";
import AdminStatusComponent from "@/app/(admin)/_AdminComponent/adminLayout/table/AdminStatusComponent";
import ButtonLoader from "@/components/Buttons/ButtonLoader";
import profileImage from "@/img/profileImage.jpg";
import { ToUpperCase } from "@/lib/utils";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import BlockUnblockModel from "./BlockUnblockModel";

const UserOverviewDetails = ({
  partnerDataById,
}: {
  partnerDataById: Record<string, Record<string, string>>;
}) => {
  const [blockModel, setBlockModel] = useState(false);
  const [SessionLoading, setSessionLoading] = useState(false);
  const router = useRouter();
  const user = partnerDataById?.user || {};
  const userDetails = partnerDataById?.user_details || {};

  const isApproved = user?.user_status === "APPROVED";
  const userId = user?.id;

  const DetailItem = ({ label, value }: { label: string; value: string }) => (
    <div className="pt-2">
      <p className="text-font12 text-black/40 font-normal">{label}</p>
      <p className="text-font14 text-black font-medium uppercase">
        {value || "-"}
      </p>
    </div>
  );

  const pathname = usePathname();

  const handleAdminSessionBypass = async () => {
    setSessionLoading(true);
    const formdata = new FormData();

    formdata.append(
      "distributor_id",
      String(Number(pathname.split("/").pop()))
    );

    const response = await handleSessionBypass(
      formdata,
      "admin_hub/session-bypass/session-bypass-user/"
    );
    if (response.status === "success") {
      localStorage.setItem("isSessionBypass", "true");
      if (response?.data?.user_role === "DISTRIBUTOR") {
        router.push("/distributor-dashboard");
      }
      if (response?.data?.user_role === "RETAILER") {
        router.push("/retailer-dashboard");
      }
    }
    setSessionLoading(false);
  };

  return (
    <>
      {blockModel && (
        <BlockUnblockModel
          blockModel={blockModel}
          setBlockModel={setBlockModel}
          id={userId}
          blockBtn={isApproved}
        />
      )}
      <div className="col-span-3 w-full h-full border-r border-grayBorder">
        <div className="w-full h-full">
          <div className="w-full p-4 text-center">
            {/* Optional Partner Overview Image */}
            <div className="flex justify-center items-center">
              <Image
                src={partnerDataById?.user?.profile_image || profileImage}
                alt="partneroverview"
                width={3000}
                height={200}
                className="w-[400px] h-[400px] "
                unoptimized
              />
            </div>

            <p className="text-font14 text-textColor font-medium uppercase">
              {user?.name}
            </p>
            <p className="text-font12 text-textColor font-normal">
              Partner ID:{" "}
              <span className="font-medium text-font14 text-textColor">
                {userDetails?.pud_unique_id}
              </span>
            </p>

            {(partnerDataById?.user?.user_status === "APPROVED" ||
              partnerDataById?.user?.user_status === "BLOCKED") && (
                <div className="flex justify-center gap-2 pt-2">
                  <button
                    type="button"
                    className="btn-red uppercase font-semibold"
                    onClick={() => setBlockModel(true)}
                  >
                    {isApproved ? "Block" : "Unblock"}
                  </button>
                  <button
                    type="button"
                    className="btn-red uppercase font-semibold"
                    onClick={handleAdminSessionBypass}
                  >
                    {SessionLoading ? <ButtonLoader /> : "Login"}
                  </button>
                </div>
              )}
          </div>

          <div className="flex px-2 py-1 justify-between items-center border-t border-grayBorder">
            <h1 className="font-semibold text-font16 capitalize">Status</h1>
            <AdminStatusComponent status={partnerDataById?.user?.user_status} />
          </div>

          {/* Personal Details */}
          <div className="w-full border-y p-2 border-grayBorder">
            <h1 className="font-bold text-font18 capitalize">
              Personal Details
            </h1>
            <p className="font-normal text-font12">
              Clean top section with personal identity details.
            </p>
            <DetailItem label="Name" value={user?.name} />
            <DetailItem label="Contact Number" value={user?.contact_no} />
            <DetailItem label="Email ID" value={user?.email} />
            <DetailItem
              label="Aadhar Number"
              value={userDetails?.aadhaar_card}
            />
            <DetailItem
              label="PAN Number"
              value={ToUpperCase(userDetails?.pan_card)}
            />
            <DetailItem label="Role Name" value={user?.user_category} />
            <DetailItem label="Address" value={userDetails?.address} />
          </div>

          {/* Company Information */}
          <div className="w-full p-2">
            <h1 className="font-bold text-font18 capitalize">
              Company Information
            </h1>
            <p className="font-normal text-font12">
              Clean top section with personal identity details.
            </p>
            <DetailItem label="Name" value={userDetails?.shop_name} />
            <DetailItem
              label="GST Number"
              value={userDetails?.shop_gst_number}
            />
            <DetailItem
              label="Business Type"
              value={userDetails?.busniess_type}
            />
            <DetailItem label="Address" value={userDetails?.shop_address} />
          </div>
        </div>
      </div>
    </>
  );
};

export default UserOverviewDetails;

// "use client";
// import React from "react";
// import StatusButton from "@/component/global/StatusButton";
// import Image from "next/image";
// import overImg from "@/img/overviewImg.png";
// const OverviewDetails = () => {
//   return (
//     <div className="h-full w-full">
//       <div className="w-full px-3 py-5">
//         <div className="w-full text-center">
//           <div className="w-[150px] h-[110px] border-4 border-lineColor mb-3 mx-auto">
//             <Image
//               src={overImg}
//               width={0}
//               height={0}
//               alt=""
//               className="object-fill h-full"
//             />
//           </div>
//           <h6 className="capitalize text-textColor font-semibold text-font15">
//             Devendra KUMAR
//           </h6>
//           <p className="capitalize text-textColor font-normal text-font13">
//             Partner ID: 5487587DG54
//           </p>
//           <div className="flex items-center justify-center w-full gap-x-2 mt-3">
//             <button type="button" className="redBtn">
//               Block
//             </button>
//             <button type="button" className="redBtn">
//               Login
//             </button>
//           </div>
//         </div>
//       </div>
//       <div className="w-full flex items-center justify-between px-3 py-2 border-lineColor border-y">
//         <p className="text-font16 text-textColor font-semibold capitalize">
//           status
//         </p>
//         <div className="relative">
//           <StatusButton status="Pending" />
//         </div>
//       </div>
//       <div className="w-full px-3 py-2 border-lineColor border-b">
//         <h3 className="text-font16 font-semibold text-textColor capitalize">
//           Personal Details
//         </h3>
//         <p className="text-font13 font-normal text-textColor">
//           Clean top section with personal identity details.
//         </p>
//         <div className="w-full mt-2 mb-2">
//           <p className="capitalize text-font14 text-textColor/40 font-normal">
//             Name
//           </p>
//           <h5 className="capitalize text-font14 text-textColor font-medium">
//             sanjiv kumar
//           </h5>
//         </div>
//         <div className="w-full mt-2 mb-2">
//           <p className="capitalize text-font14 text-textColor/40 font-normal">
//             Contact Number
//           </p>
//           <h5 className="capitalize text-font14 text-textColor font-medium">
//             895 958 5689, 963 896 5698
//           </h5>
//         </div>
//         <div className="w-full mt-2 mb-2">
//           <p className="capitalize text-font14 text-textColor/40 font-normal">
//             Email ID
//           </p>
//           <h5 className="capitalize text-font14 text-textColor font-medium">
//             Abc@gmail.com
//           </h5>
//         </div>
//         <div className="w-full mt-2 mb-2">
//           <p className="capitalize text-font14 text-textColor/40 font-normal">
//             Aadhar Number
//           </p>
//           <h5 className="capitalize text-font14 text-textColor font-medium">
//             380414759599
//           </h5>
//         </div>
//         <div className="w-full mt-2 mb-2">
//           <p className="capitalize text-font14 text-textColor/40 font-normal">
//             PAN Number
//           </p>
//           <h5 className="capitalize text-font14 text-textColor font-medium">
//             IBAPK9017G
//           </h5>
//         </div>
//         <div className="w-full mt-2 mb-2">
//           <p className="capitalize text-font14 text-textColor/40 font-normal">
//             Role name
//           </p>
//           <h5 className="capitalize text-font14 text-textColor font-medium">
//             Retailer
//           </h5>
//         </div>
//         <div className="w-full mt-2">
//           <p className="capitalize text-font14 text-textColor/40 font-normal">
//             Address
//           </p>
//           <h5 className="capitalize text-font14 text-textColor font-medium">
//             132, My Street, Udhna, surat, Gujarat 394210
//           </h5>
//         </div>
//       </div>
//       <div className="w-full px-3 py-2">
//         <h3 className="text-font16 font-semibold text-textColor capitalize">
//           Company Information
//         </h3>
//         <p className="text-font13 font-normal text-textColor">
//           Clean top section with personal identity details.
//         </p>
//         <div className="w-full mt-2 mb-2">
//           <p className="capitalize text-font14 text-textColor/40 font-normal">
//             Name
//           </p>
//           <h5 className="capitalize text-font14 text-textColor font-medium">
//             Ramanie Store
//           </h5>
//         </div>
//         <div className="w-full mt-2 mb-2">
//           <p className="capitalize text-font14 text-textColor/40 font-normal">
//             GST Number
//           </p>
//           <h5 className="capitalize text-font14 text-textColor font-medium">
//             IBAPK9017G
//           </h5>
//         </div>
//         <div className="w-full mt-2 mb-2">
//           <p className="capitalize text-font14 text-textColor/40 font-normal">
//             GST type
//           </p>
//           <h5 className="capitalize text-font14 text-textColor font-medium">
//             Retailer
//           </h5>
//         </div>
//         <div className="w-full mt-2">
//           <p className="capitalize text-font14 text-textColor/40 font-normal">
//             Address
//           </p>
//           <h5 className="capitalize text-font14 text-textColor font-medium">
//             132, My Street, Udhna, surat, Gujarat 394210
//           </h5>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OverviewDetails;
