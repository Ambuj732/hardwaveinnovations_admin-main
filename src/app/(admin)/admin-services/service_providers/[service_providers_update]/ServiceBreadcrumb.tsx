import { useRouter } from "next/navigation";
import { RiArrowGoBackFill } from "react-icons/ri";

interface ServiceBreadcrumbProps {
  adminButton?: boolean;
  handleAdminCharge?: () => void;
  handleCancel?: () => void;
}

const ServiceBreadcrumb = ({
  handleCancel,
}: // adminButton,
// handleAdminCharge,
ServiceBreadcrumbProps) => {
  const router = useRouter();
  return (
    <div className="w-full border-b border-lineColor px-2 md:px-3 py-[6px] flex justify-between items-center bg-white">
      <div className="relative flex items-center gap-x-3">
        <button
          type="button"
          onClick={() => router.push("/admin-services/service_providers")}
          className="bg-white p-[9px] border border-lineColor uppercase rounded-[2px] font-normal md:block hidden group cursor-pointer hover:bg-redColor "
        >
          <RiArrowGoBackFill className="size-4 text-redColor font-medium group-hover:text-white" />
        </button>
        <div className="relative">
          <div className="mb-1 w-full hidden md:block">
            <ul className="flex items-center justify-start">
              <li className="text-[12px] font-normal text-textColor capitalize">
                Masters/
              </li>
              <li className="text-[12px] font-normal text-textColor capitalize">
                Service providers/
              </li>
              <li className="text-[12px] font-normal text-redColor capitalize">
                update Service providers
              </li>
            </ul>
          </div>
          <h5 className="text-font16 text-textColor font-semibold uppercase">
            update Service providers
          </h5>
        </div>
      </div>
      <div className="relative flex items-center gap-x-2">
        {/* {adminButton && (
        <div
          onClick={handleAdminCharge}
          className="cursor-pointer border border-redColor py-[8px] rounded-[5px] px-3 text-redColor bg-white hover:bg-textColor hover:text-white hover:border-textColor transition-all duration-300 ease-in text-font15 uppercase flex items-center"
        >
          View Admin Charge <PiClipboardTextFill className="size-5" />
        </div>
      )} */}
        <button type="button" className="redBtn" onClick={handleCancel}>
          cancel
        </button>

        <button type="submit" className="redBtn">
          submit
        </button>
      </div>
    </div>
  );
};

export default ServiceBreadcrumb;
