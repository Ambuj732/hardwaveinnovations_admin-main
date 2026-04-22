"use client";
import Image from "next/image";
import React, { useState } from "react";
import alertimg from "@/img/alertimg.jpg";
import toast from "react-hot-toast";
import { AdminContext } from "@/context/AdminContext";
import { handelBlockUnBlock } from "@/apis/adminApis/users/BlockUnBlockApi";

function BlockUnblockModel({
  blockModel,
  setBlockModel,
  id,
  blockBtn,
}: {
  blockModel: boolean;
  setBlockModel: React.Dispatch<React.SetStateAction<boolean>>;
  id: string;
  blockBtn: boolean;
}) {
  const [loader, setLoader] = useState(false);

  const { setAdminWalletChange } = AdminContext();

  const handleDeleteClick = async () => {
    setLoader(true);

    const formData = new FormData();
    formData.append("user_id", id.toString());

    const success = await handelBlockUnBlock({ formData: formData });
    if (success?.status === "success") {
      toast.success(success?.message);
      setBlockModel(!blockModel);
      setAdminWalletChange(new Date()?.toString());
      setLoader(false);
      window.location.reload();
    } else {
      toast.error(`${success?.message}`);
      setLoader(false);
    }
  };

  return (
    <>
      {/* <DeleteAlertModel
        deleteAlertModel={deleteAlertModel}
        setDeleteAlertModel={setDeleteAlertModel}
        deleteMessage={deleteMessage}
      /> */}
      {blockModel && (
        <div className=" overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-[10] justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative p-4 w-full max-w-[540px] max-h-full">
            <div className="relative bg-white rounded-md shadow ">
              <div className="p-6">
                <div className="w-full mx-auto text-center mb-4">
                  <Image
                    src={alertimg}
                    width={0}
                    height={0}
                    alt=""
                    className="text-center max-w-[150px] mx-auto w-full"
                  />
                  <h5 className="text-textColor text-font18 font-semibold mb-2 uppercase ">
                    confirm {blockBtn ? "block" : "unblock"}: this admin will be{" "}
                    {blockBtn ? "block" : "unblock"}
                  </h5>
                  <p className="text-textColor text-center text-font17 font-medium capitalize">
                    do you want to proceed?
                  </p>
                </div>
                <div className="flex justify-center items-center gap-x-3">
                  <button
                    type="button"
                    className="button !px-6"
                    onClick={() => setBlockModel(!blockModel)}
                    disabled={loader}
                  >
                    cancel
                  </button>
                  <button
                    type="button"
                    className="button !px-6"
                    onClick={() => handleDeleteClick()}
                    disabled={loader}
                  >
                    {loader ? "loading..." : blockBtn ? "block" : "unblock"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default BlockUnblockModel;
