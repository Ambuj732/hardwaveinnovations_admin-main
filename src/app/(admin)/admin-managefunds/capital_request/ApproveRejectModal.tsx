"use client";
import { handleApproveReject } from "@/apis/adminApis/managefunds/capitalRequestApis";
import { AdminContext } from "@/context/AdminContext";
import loader from "@/img/btnLoader.gif";
import Image from "next/image";
import React, { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";

interface Props {
  model: boolean;
  setModel: React.Dispatch<React.SetStateAction<boolean>>;
  ApproveRejectPayload: {
    fr_id: string;
    request_status: string;
    reason: string;
  };
  setApproveRejectPayload: React.Dispatch<
    React.SetStateAction<{
      fr_id: string;
      request_status: string;
      reason: string;
    }>
  >;
  ApproveRejectMethod: string;
  setApproveRejectMethod: React.Dispatch<React.SetStateAction<string>>;
}
const ApproveRejectModal = ({
  model,
  setModel,
  ApproveRejectPayload,
  setApproveRejectPayload,
  ApproveRejectMethod,
  setApproveRejectMethod,
}: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const { setAdminWalletChange } = AdminContext();

  const { handleSubmit } = useForm<{ reason: string }>({
    mode: "all",
  });

  const onSubmit: SubmitHandler<{ reason: string }> = async (data) => {
    setIsLoading(true);
    if (data?.reason?.length > 500) {
      toast.error("Reason should be less than 500 characters");
      setIsLoading(false);
      return;
    }
    const formData = new FormData();

    formData.append("fr_id", String(ApproveRejectPayload?.fr_id));
    formData.append("request_status", ApproveRejectPayload?.request_status);
    formData.append("reason", ApproveRejectPayload?.reason);

    const response = await handleApproveReject(formData);

    if (response?.status === "success") {
      toast.success(response.message);
      setModel(false);
      setIsLoading(false);
      setApproveRejectMethod("");
      setAdminWalletChange(new Date()?.toString());
    } else {
      toast.error(response?.message);
      setIsLoading(false);
    }
  };

  return (
    <>
      {model && (
        <div className=" overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative  w-full max-w-[400px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md">
              <div className="px-3 py-3 w-full bg-grayColor rounded-t-md border-b border-lineColor ">
                <h5 className="text-textColor text-font16 font-semibold uppercase">
                  Approve
                </h5>
              </div>
              <div className="p-3 w-full">
                <form
                  onSubmit={
                    // e.preventDefault();
                    handleSubmit(onSubmit)
                  }
                >
                  <p className="text-font14 text-textColor mb-1 capitalize">
                    Reason
                  </p>
                  <textarea
                    name="Reason"
                    id=""
                    placeholder={`${ApproveRejectMethod} Reason`}
                    rows={3}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
                      setApproveRejectPayload({
                        ...ApproveRejectPayload,
                        reason: e.target.value,
                      });
                    }}
                    className="w-full mb-4 border border-lineColor bg-transparent px-3 py-2 rounded-[4px] outline-none text-font14 placeholder:text-textColor/30 focus:bg-lineColor/20 placeholder:capitalize"
                  />
                  <div className="relative w-full justify-center flex gap-x-3">
                    <button
                      type="button"
                      className="redBtn"
                      onClick={() => {
                        setModel(false);
                        setApproveRejectMethod("");
                      }}
                      disabled={isLoading}
                    >
                      cancel
                    </button>
                    <button
                      type="submit"
                      className="redBtn"
                      disabled={isLoading}
                    >
                      <div className="flex justify-center items-center">
                        {isLoading ? (
                          <Image
                            unoptimized={true}
                            src={loader}
                            alt="loader"
                            width={0}
                            height={0}
                            className="md:w-[21px] md:h-[21px] w-[18px] h-[18px]"
                          />
                        ) : (
                          "submit"
                        )}
                      </div>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ApproveRejectModal;
