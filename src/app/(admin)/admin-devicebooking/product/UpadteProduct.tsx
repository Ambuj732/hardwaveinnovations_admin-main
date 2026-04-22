"use client";
import React, { useEffect } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";
import { AdminContext } from "@/context/AdminContext";
import { handleProductListUpdate } from "@/apis/adminApis/device/Productcategory";
import ModalWrapper from "@/components/modal/ModalWrapper";
import { ModalButton } from "@/components/Buttons/ModalButton";
import FormNumber from "../../_AdminComponent/admin_forminputs/FormNumber";

const UpadteProductModel = ({
  modal,
  setModal,
  productData,
}: {
  modal: boolean;
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
  productData: {
    dp_id: string;
    price: string;
    stock_quantity: string;
  };
}) => {
  const { setAdminWalletChange } = AdminContext();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
  } = useForm({
    mode: "all",
    resolver: yupResolver(
      yup.object({
        price: yup.string().required("Price is required"),
        stock_quantity: yup.string().required("Quantity is required"),
      })
    ),
  });

  const handelSubmit: SubmitHandler<FieldValues> = async (data) => {
    const formData = new FormData();
    formData.append("product_id", `${productData.dp_id}`);
    formData.append("price", data.price);
    formData.append("stock_quantity", data.stock_quantity);

    const response = await handleProductListUpdate(formData);
    if (response?.status === "success") {
      toast.success("product Updated Successfully");
      setModal(false);
      setAdminWalletChange(new Date().toISOString());
    } else {
      toast.error(response?.message || "couldn't update product.");
    }
  };

  useEffect(() => {
    if (productData) {
      setValue("price", productData.price);
      setValue("stock_quantity", productData.stock_quantity);
    }
  }, [productData, modal]);

  return (
    <>
      <ModalWrapper modeltitle="Update Product" model={modal}>
        <form onSubmit={handleSubmit(handelSubmit)} className="p-3">
          <FormNumber
            inputLable="Price"
            inputname="price"
            inputplaceholder="Price"
            register={register}
            errors={errors}
            mandatory={true}
          />{" "}
          <FormNumber
            inputLable="Quantity"
            inputname="stock_quantity"
            inputplaceholder="Quantity"
            register={register}
            errors={errors}
            mandatory={true}
          />{" "}
          <div className="flex justify-end gap-2">
            <ModalButton
              handleClose={() => setModal(false)}
              closeButtonText="Close"
              submitButtonText="Update"
              isSubmitting={isSubmitting}
            />
          </div>
        </form>
      </ModalWrapper>
    </>
  );
};

export default UpadteProductModel;
