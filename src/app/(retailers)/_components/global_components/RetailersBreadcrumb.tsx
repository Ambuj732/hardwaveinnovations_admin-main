"use client";
import Image from "next/image";
import bharatLogo from "@/img/bharat-connect-logo.png";

interface RetailersBreadcrumbProps {
  title?: string;
  firstLink?: string;
  secondLink?: string;
  mainLink?: string;
  change?: boolean;
  BharatLogo?: boolean;
  addModal?: boolean;
  fundRequest?: boolean;
  fundTransfer?: boolean;
  OnModal?: () => void;
  fundRequestModal?: () => void;
  OnTransferModal?: () => void;
}
const RetailersBreadcrumb = ({
  title,
  firstLink,
  secondLink,
  mainLink,
  change,
  BharatLogo,
  addModal,
  fundRequest,
  fundTransfer,
  OnModal,
  fundRequestModal,
  OnTransferModal,
}: RetailersBreadcrumbProps) => {
  return (
    <div className="w-full border-b border-lineColor px-2 md:px-3 py-[6px] flex justify-between items-center bg-white">
      <div className="relative">
        <div className="mb-1 w-full hidden md:block">
          <ul className="flex items-center justify-start">
            <li className="text-[12px] font-normal text-textColor capitalize">
              {firstLink}
            </li>
            <li className="text-[12px] font-normal text-textColor capitalize">
              {secondLink}
            </li>
            <li className="text-[12px] font-normal text-redColor capitalize">
              {mainLink}
            </li>
          </ul>
        </div>
        <h5 className="text-font16 text-textColor font-semibold uppercase line-clamp-1">
          {title}
        </h5>
      </div>
      <div className="relative flex items-center gap-x-2">
        {change && (
          <div className="flex items-center justify-end gap-x-2.5">
            <div className="relative hidden md:block">
              <p className="text-textColor text-font14 font-normal text-start md:text-end capitalize">
                mobile number:
                <span className="md:text-font14 font-semibold ms-1">
                  8600226184
                </span>
              </p>
              <p className="text-textColor text-font14 font-normal text-start md:text-end capitalize">
                total limit:
                <span className="md:text-font14 font-semibold ms-1">
                  ₹50000.00
                </span>
              </p>
            </div>
            <button type="submit" className="redBtn !w-auto">
              change
            </button>
          </div>
        )}
        {BharatLogo && (
          <Image
            src={bharatLogo}
            width={0}
            height={0}
            alt=""
            className="w-full max-w-[80px]"
          />
        )}
        {addModal && (
          <button type="button" className="redBtn !w-auto" onClick={OnModal}>
            + add
          </button>
        )}
        {fundTransfer && (
          <button
            type="button"
            className="redBtn !w-auto"
            onClick={OnTransferModal}
          >
            Quick transfer
          </button>
        )}
        {fundRequest && (
          <button
            type="button"
            className="redBtn !w-auto"
            onClick={fundRequestModal}
          >
            Quick fund request
          </button>
        )}
      </div>
    </div>
  );
};

export default RetailersBreadcrumb;
