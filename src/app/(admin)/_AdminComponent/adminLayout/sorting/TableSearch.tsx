import searchImg from "@/img/search.svg";
import Image from "next/image";

const TableSearch = ({
  setTableSearch,
}: {
  setTableSearch: React.Dispatch<React.SetStateAction<string>>;
}) => {
  return (
    <div className=" border border-lineColor max-w-full md:max-w-[300px] w-full">
      <div className="flex justify-between items-center">
        <input
          type="text"
          placeholder="Search.."
          className="w-full !py-[5px] px-3 pe-0 relative focus:outline-none text-font14 font-normal text-textColor h-full placeholder:text-placeholder/35"
          onChange={(e) => {
            setTableSearch(String(e.target.value));
          }}
        />
        <button
          type="button"
          className="px-3 h-full bg-white flex justify-center items-center"
        >
          <Image src={searchImg} width={20} height={20} alt="Search" />
        </button>
      </div>
    </div>
  );
};

export default TableSearch;
