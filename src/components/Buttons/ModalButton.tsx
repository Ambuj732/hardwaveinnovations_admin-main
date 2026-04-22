"use client";
import btnloader from "@/img/btnLoader.gif";
import Image from "next/image";
import React from "react";

export function ModalButton({
  closeButtonText,
  submitButtonText,
  handleClose,
  isSubmitting,
}: {
  closeButtonText?: string;
  submitButtonText?: string;
  handleClose: () => void;
  isSubmitting: boolean;
}) {
  return (
    <>
      <button
        type="button"
        className="redBtn w-full"
        onClick={handleClose}
        disabled={isSubmitting}
      >
        {closeButtonText ?? "Cancel"}
      </button>
      <button
        type="submit"
        className="redBtn w-full whitespace-nowrap"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <div className="flex justify-center items-center w-full">
            <Image
              src={btnloader}
              alt="btnloader"
              width={0}
              height={0}
              className="w-[20px] h-[21px]"
            />
          </div>
        ) : (
          submitButtonText ?? "Submit"
        )}
      </button>
    </>
  );
}
