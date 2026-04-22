"use client";
import { useEffect, useRef } from "react";
import { IoMdAdd, IoMdClose } from "react-icons/io";
import React from "react";
import { FocusTrap } from "focus-trap-react";

function ModalWrapper({
  model,
  modeltitle,
  modalHeaderChildren,
  children,
  handleClose,
  handleAddItem,
  className,
}: {
  model: boolean;
  modeltitle: string;
  modalHeaderChildren?: React.ReactNode;
  children: React.ReactNode;
  handleClose?: () => void;
  handleAddItem?: () => void;
  className?: string;
}) {
  const mainDivRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (model && mainDivRef.current) {
      mainDivRef.current.focus();
    }
  }, [model]);
  return (
    <>
      {model && (
        <FocusTrap active={model}>
          <div className="overflow-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
            {/* <FocusTrap active={model}> */}
            <div
              className={`relative px-4 w-full max-w-[380px] max-h-[calc(100%-10px)] overflow-y-auto horizontal-scroll ${className}`}
            >
              <div className="relative bg-white rounded-md shadow">
                <div className="flex items-center justify-between p-4 border-b rounded-t bg-tableHover border-grayBorder ">
                  <h3 className="text-font16 font-semibold text-textColor uppercase">
                    {modeltitle}
                  </h3>
                  {modalHeaderChildren}
                  {handleClose && (
                    <button
                      type="button"
                      className=" bg-redColor cursor-pointer text-white rounded-full text-sm w-6 h-6 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
                      data-modal-hide="default-modal"
                      onClick={handleClose}
                    >
                      <IoMdClose />
                    </button>
                  )}
                  {handleAddItem && (
                    <button
                      type="button"
                      className=" bg-redColor cursor-pointer text-white rounded-full text-sm w-6 h-6 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
                      data-modal-hide="default-modal"
                      onClick={handleAddItem}
                    >
                      <IoMdAdd />
                    </button>
                  )}
                </div>
                {children}
              </div>
            </div>
            {/* </FocusTrap> */}
          </div>
        </FocusTrap>
      )}
    </>
  );
}

export default ModalWrapper;
