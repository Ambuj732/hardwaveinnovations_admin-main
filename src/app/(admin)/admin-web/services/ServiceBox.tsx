"use client";
import image from "@/img/service-group.png";
import siteIcon from "@/img/siteIcon.png";
import type { StaticImageData } from "next/image";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { IoMdEyeOff } from "react-icons/io";
import { IoEye } from "react-icons/io5";
import { PiTrashFill } from "react-icons/pi";
import { RiEdit2Fill } from "react-icons/ri";
interface ServicesProps {
  img?: string | StaticImageData;
  icon?: string | StaticImageData;
  MainTitle?: string;
  SubTitle?: string;
  description?: string;
  label?: string;
  service_id?: number;
  handleVisibilityToggle?: (id: number) => void;
  setDeleteId?: React.Dispatch<React.SetStateAction<number | null>>;
  setDeleteServiceModal?: React.Dispatch<React.SetStateAction<boolean>>;
  setBgDisable?: React.Dispatch<React.SetStateAction<boolean>>;
  bgDisable?: boolean;
  is_deactive?: boolean;
}
const ServiceBox = ({
  img,
  icon,
  MainTitle,
  SubTitle,
  description,
  label,
  service_id,
  handleVisibilityToggle,
  setDeleteId,
  setDeleteServiceModal,
  is_deactive,
}: ServicesProps) => {
  const router = useRouter();

  return (
    <div
      className={`border relative border-lineColor p-3 rounded-md mb-3  overflow-hidden ${
        is_deactive
          ? "bg-lineColor after:content-[''] after:absolute after:inset-0 after:bg-white after:opacity-50 after:z-0 after:rounded-md"
          : "bg-grayColor"
      }`}
    >
      <div className="flex items-center justify-center bg-red-200 w-full h-[150px]">
        <Image
          src={img || image}
          alt=""
          width={3000}
          height={3000}
          className="h-[150px]"
          unoptimized
        />
      </div>
      <div className="flex justify-start items-center gap-x-3 mb-3">
        <div className="flex items-center justify-center bg-redColor rounded-full p-2">
          <Image
            src={icon || siteIcon}
            alt=""
            width={3000}
            height={100}
            className="rounded-full w-[30px] h-[30px]"
            unoptimized
          />
        </div>
        {/* <div className="w-[42px] h-[42px] rounded-full flex items-center justify-center p-2 border-[2px] border-lineColor bg-redColor">
          <Image src={icon || siteIcon} width={0} height={0} alt="" />
        </div> */}
        <div className="relative">
          <h5 className="text-font18 text-textColor font-semibold">
            {MainTitle}
          </h5>
          <h6 className="text-textColor text-font13 font-semibold">
            {SubTitle}
          </h6>
        </div>
      </div>
      <div className="w-full">
        <p
          className="text-font13 font-normal text-textColor text-justify mb-3 line-clamp-3"
          dangerouslySetInnerHTML={{
            __html:
              (description ?? "").length > 240
                ? (description ?? "").slice(0, 240) + "..."
                : description ?? "",
          }}
        ></p>
        <h6 className="text-font14 font-semibold text-textColor mb-3">
          {label}
        </h6>
      </div>
      <div className="flex items-center justify-start w-full gap-x-1 relative z-10">
        <button
          type="button"
          className="border border-lineColor rounded-s-md p-2 bg-white"
          onClick={() => router.push(`/admin-web/services/${service_id}`)}
        >
          <RiEdit2Fill className="text-redColor size-5 cursor-pointer" />
        </button>
        <button
          type="button"
          className="border border-lineColor p-2 bg-white"
          onClick={() => {
            if (handleVisibilityToggle && service_id) {
              handleVisibilityToggle(service_id);
            }
          }}
        >
          {is_deactive ? (
            <IoMdEyeOff className="text-redColor size-5 cursor-pointer" />
          ) : (
            <IoEye className="text-redColor size-5 cursor-pointer" />
          )}
        </button>
        <button
          type="button"
          className="border border-lineColor rounded-e-md p-2 bg-white"
          onClick={() => {
            if (setDeleteId) setDeleteId(service_id ?? null);
            if (setDeleteServiceModal) setDeleteServiceModal(true);
          }}
        >
          <PiTrashFill className="text-redColor size-5 cursor-pointer" />
        </button>
      </div>
    </div>
  );
};

export default ServiceBox;
