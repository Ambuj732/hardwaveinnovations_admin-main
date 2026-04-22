"use client";
interface headerProps {
  Onclick?: () => void;
}
const ServicesHeader = ({ Onclick }: headerProps) => {
  return (
    <div className="w-full border-b border-lineColor px-2 md:px-3 py-[6px] flex justify-between items-center bg-white">
      <div className="relative">
        <div className="mb-1 w-full hidden md:block">
          <ul className="flex items-center justify-start">
            <li className="text-[12px] font-normal text-textColor capitalize">
              Web /
            </li>

            <li className="text-[12px] font-normal text-redColor capitalize">
              Services
            </li>
          </ul>
        </div>
        <h5 className="text-font16 text-textColor font-semibold uppercase">
          services
        </h5>
      </div>
      <div className="relative flex items-center gap-x-2">
        <button type="button" className="redBtn !w-auto" onClick={Onclick}>
          create
        </button>
      </div>
    </div>
  );
};

export default ServicesHeader;
