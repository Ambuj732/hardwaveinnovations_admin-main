import Image from "next/image";
import React, { useState } from "react";
import { BsThreeDots } from "react-icons/bs";
import { RiCheckFill, RiCloseFill, RiEdit2Fill } from "react-icons/ri";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";
import { AdminContext } from "@/context/AdminContext";
import FormNumber from "../../_AdminComponent/admin_forminputs/FormNumber";
import { handleProductListUpdate } from "@/apis/adminApis/device/Productcategory";
function ProductDetails({
  setSelectedItem,
  productData,
}: {
  productData: {
    product_image_url: string;
    brand_name: string;
    model_name: string;
    price: string;
    description: string;
    category_name: string;
    stock_quantity: number;
    serial_numbers: string;
    product_category: string;
    dp_id: number;
  };
  setSelectedItem: React.Dispatch<React.SetStateAction<number>>;
}) {
  const { setAdminWalletChange } = AdminContext();
  const [editPrice, setEditPrice] = useState(false);
  const [actionDropDown, setActionDorpDown] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm({
    mode: "all",
    resolver: yupResolver(
      yup.object({
        price: yup.string().required("Price is required"),
      })
    ),
  });

  const dataPrice = watch("price");

  const handleEditPrice = () => {
    setEditPrice(!editPrice);
    setValue("price", dataPrice ?? productData.price);
  };

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const formData = new FormData();
    formData.append("product_id", `${productData.dp_id}`);
    formData.append("price", data.price);

    const response = await handleProductListUpdate(formData);
    if (response?.status === "success") {
      toast.success("product Updated Successfully");
      setEditPrice(false);
      setAdminWalletChange(response);
    } else {
      toast.error(response?.message || "couldn't update product.");
    }
  };

  return (
    <div className="w-full xl:border-none border border-grayBorder horizontal-scroll xl:relative fixed xl:h-full overflow-auto h-[100vh] bg-white max-w-[500px] top-0 right-0 bottom-0 z-[50]">
      {/* <div className="w-full h-full  bg-white max-w-[500px]"> */}
      <div className="px-3 py-2 border-b border-grayBorder w-full flex justify-between">
        <div className="w-full flex justify-start items-center gap-x-3">
          <h5 className="text-font14 text-textColor font-semibold">
            Product Details
          </h5>
        </div>
        <div className="w-full flex justify-end">
          <button
            type="button"
            onClick={() => setActionDorpDown(!actionDropDown)}
          >
            <BsThreeDots className="size-6 text-redColor" />
          </button>
          {actionDropDown && (
            <div className="absolute top-[30px] z-[1] right-0 bg-white drop-shadow-xl  border border-grayBorder min-w-[110px] ">
              <ul className="m-0 p-0">
                <li
                  onClick={() => {
                    setSelectedItem(0);
                    setActionDorpDown(!actionDropDown);
                  }}
                  className="hover:bg-tableHover py-[6px] px-2 text-font13 text-textColor font-medium capitalize text-center"
                >
                  close
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>

      <Image
        src={productData?.product_image_url}
        width={3000}
        height={0}
        alt=""
        className="max-h-[200px]"
        unoptimized
      />

      <div className=" p-3 border-b border-grayBorder w-full">
        <div className="flex justify-between items-center w-full mb-2">
          <div>
            <h5 className="text-font14 text-textColor font-semibold mb-1">
              {productData.brand_name}
            </h5>
            <p className="text-font14 text-textColor font-normal">
              {productData.model_name}
            </p>
          </div>
          {editPrice ? (
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="flex items-end  gap-x-2">
                <FormNumber
                  inputLable="Price"
                  inputname="price"
                  register={register}
                  errors={errors}
                  mandatory={true}
                />{" "}
                <button
                  type="submit"
                  className="cursor-pointer border border-greenBlueish text-greenBlueish mb-3"
                >
                  <RiCheckFill />
                </button>
                <p
                  className="cursor-pointer border border-err text-err mb-3"
                  onClick={() => handleEditPrice()}
                >
                  <RiCloseFill />
                </p>
              </div>
            </form>
          ) : (
            <div className="flex items-center gap-x-2 text-font14 text-textColor font-normal">
              ₹{dataPrice ?? productData.price}{" "}
              <p onClick={handleEditPrice}>
                <RiEdit2Fill className="text-redColor" />
              </p>
            </div>
          )}
        </div>
        <p
          className="text-font14 font-normal text-textColor  dotted-list"
          dangerouslySetInnerHTML={{
            __html: productData.description,
          }}
        />
      </div>
      <div className=" p-3 border-b border-grayBorder w-full">
        <div className="flex justify-between items-center w-full mb-2">
          <div>
            <h5 className="text-font14 text-textColor font-normal  mb-1">
              Stock Quantity
            </h5>
            <p className="text-font14 text-textColor font-semibold ">
              {productData.stock_quantity}
            </p>
          </div>
          <label
            htmlFor=""
            className={`${
              productData.stock_quantity > 0
                ? "text-greenBlueish border-greenBlueish"
                : "text-err border-err"
            } border  rounded-sm px-4 py-1  text-font14 font-normal`}
          >
            {productData.stock_quantity > 0 ? "In Stock" : "Out of Stock"}
          </label>
        </div>
      </div>
      <div className=" p-3 border-b border-grayBorder w-full">
        <div className="flex justify-between items-center w-full">
          <div>
            <h5 className="text-font14 text-textColor font-normal  mb-1">
              Serial Numbers
            </h5>
            <p className="text-font14 text-textColor font-semibold ">
              {productData.serial_numbers}
            </p>
          </div>
        </div>
      </div>
      <div className=" p-3 border-b border-grayBorder w-full">
        <div className="flex justify-between items-center w-full">
          <div>
            <h5 className="text-font14 text-textColor font-normal  mb-1">
              Category
            </h5>
            <p className="text-font14 text-textColor font-semibold ">
              {productData.product_category}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
