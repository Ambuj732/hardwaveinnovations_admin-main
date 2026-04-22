"use client";
import deleteImg from "@/img/delete.svg";
import Image from "next/image";

export const ConfirmationModal = ({
  toggle,
  handleClose,
  handleDelete,
  DeleteLoading,
}: {
  toggle: boolean;
  handleClose: () => void;
  handleDelete: () => void;
  DeleteLoading: boolean;
}) => {
  return (
    <>
      {toggle && (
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
                        onClick={handleDelete}
                      >
                        {DeleteLoading ? "deleting..." : "delete"}
                      </button>
                      <button
                        type="button"
                        className="redBtn"
                        onClick={handleClose}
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

export default ConfirmationModal;
