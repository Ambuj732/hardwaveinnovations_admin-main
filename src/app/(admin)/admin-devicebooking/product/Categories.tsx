import React from "react";
import { IoCloseCircleSharp } from "react-icons/io5";

function Categories({
  filter,
  setFilter,
  categoryData,
  categoryId,
  setCategoryId,
}: {
  filter: boolean;
  setFilter: React.Dispatch<React.SetStateAction<boolean>>;
  categoryData: {
    dc_id: number;
    name: string;
  }[];

  categoryId: number;
  setCategoryId: React.Dispatch<React.SetStateAction<number>>;
}) {
  return (
    <>
      <div className="border-e border-grayBorder fixed top-0 left-0 bg-white md:relative max-w-[250px] xl:max-w-full h-full w-full p-3 z-[1]">
        <div className="w-full">
          <div className="justify-end flex w-full xl:hidden">
            <button
              type="button"
              onClick={() => {
                setFilter(!filter);
              }}
            >
              <IoCloseCircleSharp className="size-6 text-redColor" />
            </button>
          </div>

          <p className="text-textColor text-font14 font-semibold mb-3">
            Product Categories
          </p>
          <button
            type="button"
            onClick={() => setCategoryId(0)}
            className={` px-3 py-2 text-left text-font14 uppercase w-full rounded-md mb-2 ${
              categoryId === 0
                ? "bg-redColor text-white font-semibold"
                : "font-medium text-textColor"
            }`}
          >
            All Product
          </button>
          <ul className="">
            {categoryData?.map((item) => (
              <li
                className={`px-3 py-2 text-left text-font14 capitalize w-full rounded-md mb-1 ${
                  categoryId === item.dc_id
                    ? "bg-redColor text-white font-semibold"
                    : "font-normal text-textColor"
                }`}
                key={item.dc_id}
                onClick={() => setCategoryId(item.dc_id)}
              >
                <label>{item.name}</label>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default Categories;
