"use client";
import Image from "next/image";
import loader from "@/img/btnLoader.gif";
import { useState } from "react";
import { AiFillEyeInvisible } from "react-icons/ai";
import { BsFillEyeFill } from "react-icons/bs";

interface BreadcrumbProps {
  exportBtn?: boolean;
  importBtn?: boolean;
  Wallet?: boolean;
  CreateModel?: () => void;
  title?: string;
  createBtnTitle?: string;
  firstLink?: string;
  secondLink?: string;
  mainLink?: string;
  createBtn?: boolean;
  submitBtn?: boolean;
  previewBtn?: boolean;
  cancel?: boolean;
  back?: boolean;
  edit?: boolean;
  OnEdit?: () => void;
  OnPreview?: () => void;
  OnImport?: () => void;
  OnExport?: () => void;
  OnCancel?: () => void;
  OnBack?: () => void;
  isSubmitting?: boolean;
}
const Breadcrumb = ({
  exportBtn,
  importBtn,
  Wallet,
  CreateModel,
  createBtnTitle,
  title,
  firstLink,
  secondLink,
  mainLink,
  createBtn,
  submitBtn,
  previewBtn,
  cancel,
  back,
  edit,
  OnEdit,
  OnPreview,
  OnImport,
  OnExport,
  OnCancel,
  OnBack,
  isSubmitting,
}: BreadcrumbProps) => {
  const [eye, setEye] = useState(true);
  return (
    <div className="w-full border-b border-lineColor px-2 md:px-3 py-[6px] flex justify-between items-center bg-white">
      <div className="relative">
        <div className="mb-1 w-full hidden md:block">
          <ul className="flex items-center justify-start">
            <li className="text-[12px] font-normal text-textColor capitalize">
              {firstLink} /
            </li>
            <li className="text-[12px] font-normal text-textColor capitalize">
              {secondLink} {secondLink ? "/" : ""}
            </li>
            <li className="text-[12px] font-normal text-redColor capitalize">
              {mainLink}
            </li>
          </ul>
        </div>
        <h5 className="text-font16 text-textColor font-semibold uppercase">
          {title}
        </h5>
      </div>
      <div className="relative flex items-center gap-x-2">
        {createBtn && (
          <button type="button" className="redBtn" onClick={CreateModel}>
            {createBtnTitle}
          </button>
        )}
        {edit && (
          <button type="button" className="redBtn" onClick={OnEdit}>
            edit
          </button>
        )}
        {submitBtn && (
          <>
            <button type="submit" className="redBtn" disabled={isSubmitting}>
              <div className="flex justify-center items-center">
                {isSubmitting ? (
                  <Image
                    unoptimized={true}
                    src={loader}
                    alt="loader"
                    width={0}
                    height={0}
                    className="md:w-[21px] md:h-[21px] w-[18px] h-[18px]"
                  />
                ) : (
                  "Submit"
                )}
              </div>
            </button>
          </>
        )}
        {back && (
          <button type="button" className="redBtn" onClick={OnBack}>
            back
          </button>
        )}
        {previewBtn && (
          <button type="button" className="redBtn" onClick={OnPreview}>
            Preview
          </button>
        )}
        {cancel && (
          <button type="button" className="redBtn" onClick={OnCancel}>
            cancel
          </button>
        )}
        {Wallet && (
          <div className="flex items-center justify-start gap-x-2">
            <h6 className="text-textColor text-[17px] font-semibold">
              {eye ? "*****" : "₹78139.37"}
            </h6>
            <div className="flex items-center gap-x-2">
              <div
                className="w-[27px] h-[27px] border border-redColor bg-redColor flex items-center justify-center rounded-full cursor-pointer"
                onClick={() => setEye(!eye)}
              >
                {eye ? (
                  <AiFillEyeInvisible className="text-white size-4" />
                ) : (
                  <BsFillEyeFill className="text-white size-4" />
                )}
              </div>
              <h6 className="text-textColor text-[17px] font-semibold capitalize">
                main Balance
              </h6>
            </div>
          </div>
        )}
        {importBtn && (
          <button type="button" className="redBtn" onClick={OnImport}>
            import
          </button>
        )}
        {exportBtn && (
          <button type="button" className="redBtn" onClick={OnExport}>
            Export
          </button>
        )}
      </div>
    </div>
  );
};

export default Breadcrumb;
