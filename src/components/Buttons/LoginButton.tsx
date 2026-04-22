"use client";
import btnloader from "@/img/btnLoader.gif";
import Image from "next/image";

export function LoginButton({
  btnName,
  isSubmitting,
}: {
  btnName: string;
  isSubmitting: boolean;
}) {
  return (
    <>
      <button
        type="submit"
        className="redBtn w-full !rounded-md !py-[11px]"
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
          <>{btnName || "Submit"}</>
        )}
      </button>
    </>
  );
}
