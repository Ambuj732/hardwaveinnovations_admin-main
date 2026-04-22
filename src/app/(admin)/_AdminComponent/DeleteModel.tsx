"use client";
import { handelDelete } from "@/apis/extraApis/delete";
import { AdminContext } from "@/context/AdminContext";
import deleteImg from "@/img/delete.svg";
import Image from "next/image";
import React, { useState } from "react";
import toast from "react-hot-toast";
interface Props {
  model: boolean;
  setModel: React.Dispatch<React.SetStateAction<boolean>>;
  id: number;
  deleteUrl: string;
  idKey: string;
  onSuccess?: () => void;
}
const DeleteModel = ({
  setModel,
  model,
  id,
  deleteUrl,
  idKey,
  onSuccess,
}: Props) => {
  const [deleteMessage, setDeleteMessage] = useState("");
  const [deleteLoader, setDeleteLoader] = useState(false);
  const [deleteAlertModel, setDeleteAlertModel] = useState(false);
  const { setAdminWalletChange } = AdminContext();

  const handleDeleteClick = async () => {
    setDeleteLoader(true);
    const formData = new FormData();
    formData.append(idKey, id.toString());
    const success = await handelDelete(deleteUrl, formData);

    if (success?.status === "success") {
      toast.success(success?.message);
      setModel(!model);
      onSuccess?.();
      setDeleteLoader(false);
      setAdminWalletChange(new Date().toString());
    } else {
      toast.error(success?.message);
      setModel(!model);
      setDeleteAlertModel(true);
      setDeleteMessage(success?.message as string);
      setDeleteLoader(false);
    }
  };
  return (
    <>
      {model && (
        <div className=" overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative p-4 w-full max-w-[430px]   max-h-full">
            <div className="h-full w-full rounded-md  bg-white">
              <div className="flex w-full justify-center rounded-md">
                <div className="w-full text-center">
                  <div className="text-center flex justify-center py-5  border-b border-lineColor">
                    <Image
                      unoptimized={true}
                      src={deleteImg}
                      width={0}
                      height={0}
                      alt=""
                    />
                  </div>
                  <div className="p-5 w-full">
                    <h2 className="text-textColor text-font22 font-bold mb-1 capitalize">
                      Confirm delete: this will be permanently delete
                    </h2>
                    <p className="text-textColor text-font14  font-normal text-center capitalize">
                      do you want to proceed?
                    </p>
                    <div className="relative w-full mt-5 justify-center flex gap-x-3">
                      <button
                        type="button"
                        className="redBtn"
                        onClick={() => handleDeleteClick()}
                      >
                        {deleteLoader ? "deleting..." : "delete"}
                      </button>
                      <button
                        type="button"
                        className="redBtn"
                        onClick={() => setModel(false)}
                      >
                        cancel
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DeleteModel;
