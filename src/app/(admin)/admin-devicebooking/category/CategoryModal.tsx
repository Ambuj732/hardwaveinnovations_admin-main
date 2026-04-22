"use client";
import { handleProductCategoryAddModel } from "@/apis/adminApis/device/Productcategory";
import { AdminContext } from "@/context/AdminContext";
import useAdminGetData from "@/hooks/AdminHooks/useAdminGetData";
import loader from "@/img/btnLoader.gif";
import { yupResolver } from "@hookform/resolvers/yup";
import Image from "next/image";
import React, { useState } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";
import InputTable from "../../_AdminComponent/admin_forminputs/InputTable";
import SelectInput from "../../_AdminComponent/admin_forminputs/SelectInput";
import TextArea from "../../_AdminComponent/admin_forminputs/TextArea";
const options = [
  { value: "chocolate", label: "Chocolate" },
  { value: "strawberry", label: "Strawberry" },
  { value: "vanilla", label: "Vanilla" },
];
interface Props {
  model: boolean;
  setModel: React.Dispatch<React.SetStateAction<boolean>>;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}

interface categorySchematype {
  category_name: string;
  category_description: string;
  parent_category_id?: yup.Maybe<string>;
}

const productCategory: yup.ObjectSchema<categorySchematype> = yup
  .object()
  .shape({
    category_name: yup.string().required("Category name must be provided"),
    category_description: yup.string().required("Description must be provided"),
    parent_category_id: yup.string().notRequired(),
  });

type Inputs = yup.InferType<typeof productCategory>;

const CategoryModal = ({
  setModel,
  model,
}: {
  model: boolean;
  setModel: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const { setAdminWalletChange } = AdminContext();
  const [selectedValue, setSelectedValue] = useState<{
    value: string;
    label: string;
  } | null>(null);

  const {
    setValue,
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(productCategory),
  });

  const { allData: categorydata, setSearch } = useAdminGetData({
    URL: "admin_hub/device-category/",
  });

  const categoryOption = categorydata?.map(
    (item: { name: string; dc_id: string }) => ({
      label: item.name,
      value: item.dc_id,
    })
  );

  const onsubmit: SubmitHandler<FieldValues> = async (data) => {
    const formData = new FormData();
    formData.append("name", data.category_name);
    formData.append("parent_id", data.parent_category_id ?? 0);
    formData.append("description", data.category_description);

    const response = await handleProductCategoryAddModel(formData);

    if (response?.status === "success") {
      toast.success("product category Created Successfully");
      reset();
      setModel(false);
      setAdminWalletChange(response);
    } else {
      toast.error(response?.msg || "couldn't create product category.");
    }
  };

  return (
    <>
      {model && (
        <div className=" overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative  w-full max-w-[350px] rounded-md bg-white max-h-full">
            <div className="h-full bg-white w-full rounded-md">
              <div className="px-3 py-3 w-full bg-grayColor rounded-t-md border-b border-lineColor ">
                <h5 className="text-textColor text-font16 font-semibold uppercase">
                  Add Category
                </h5>
              </div>
              <div className="p-3 w-full">
                <form onSubmit={handleSubmit(onsubmit)}>
                  <InputTable
                    type="text"
                    label="Category Name"
                    placeholder="Category Name"
                    InputName="category_name"
                    errors={errors}
                    touched={true}
                    register={register}
                  />
                  <SelectInput
                    option={categoryOption}
                    label="Parent Category"
                    placeholder="Select Parent Category"
                    InputName="parent_category_id"
                    // setSelectSearchValue={setSearch}
                    errors={errors}
                    touched={true}
                    control={control}
                  />
                  <TextArea
                    label="Description"
                    placeholder="Description"
                    rows={3}
                    InputName="category_description"
                    errors={errors}
                    touched={true}
                    register={register}
                  />
                  <div className="relative w-full justify-center flex gap-x-3">
                    <button
                      type="button"
                      className="redBtn"
                      onClick={() => setModel(false)}
                    >
                      cancel
                    </button>
                    <button type="submit" className="redBtn">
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
                          "submit"
                        )}
                      </div>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CategoryModal;
