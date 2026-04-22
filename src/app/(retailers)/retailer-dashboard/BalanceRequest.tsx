"use client";
import InputTable from "@/component/FormField/InputTable";
import TextArea from "@/component/FormField/TextArea";
import loader from "@/img/btnLoader.gif";
import Image from "next/image";
import React from "react";
import { AiOutlineCloseCircle } from "react-icons/ai";

interface Props {
  requestModal: boolean;
  setRequestModal: React.Dispatch<React.SetStateAction<boolean>>;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}
const BalanceRequest = ({
  setRequestModal,
  requestModal,
  loading,
  setLoading,
}: Props) => {
  return (
    <>
      {requestModal && (
        <div className=" overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative  w-full max-w-[350px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md">
              <div className="flex items-center justify-between px-3 py-3 w-full bg-grayColor rounded-t-md border-b border-lineColor">
                <p className="text-textColor text-font16 font-semibold uppercase">
                  Balance Request
                </p>
                <AiOutlineCloseCircle
                  className="text-redColor size-5 cursor-pointer"
                  onClick={() => setRequestModal(false)}
                />
              </div>
              <div className="w-full p-4">
                <form>
                  <InputTable
                    label="User name"
                    placeholder="Enter User name"
                    InputName="title"
                    disabled={true}
                  />
                  <InputTable
                    label="Contact No"
                    placeholder="Enter Contact No"
                    InputName="title"
                    disabled={true}
                  />
                  <InputTable
                    label="Amount"
                    placeholder="Enter Amount"
                    InputName="title"
                    mandatory={true}
                  />

                  <TextArea
                    label="Description"
                    placeholder="Enter Description here.."
                    rows={3}
                    ClassName="!mb-2"
                  />
                  <div className="relative w-full justify-center flex gap-x-3">
                    <button type="button" className="redBtn">
                      clear
                    </button>
                    <button type="submit" className="redBtn">
                      <div className="flex justify-center items-center">
                        {loading ? (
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

export default BalanceRequest;
