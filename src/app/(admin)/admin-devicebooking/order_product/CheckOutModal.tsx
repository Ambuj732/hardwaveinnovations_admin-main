import { ModalButton } from "@/components/Buttons/ModalButton";
import ModalWrapper from "@/components/modal/ModalWrapper";
import React, { useState } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import useAdminGetData from "@/hooks/AdminHooks/useAdminGetData";
import Image from "next/image";
import toast from "react-hot-toast";
import { AdminContext } from "@/context/AdminContext";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import FormNumber from "../../_AdminComponent/admin_forminputs/FormNumber";
import { handleDeviceOrderAdd } from "@/apis/adminApis/device/ProductOrderApi";

const schema = yup.object({
  quantity: yup.string().required("quantity is required"),
});

const CheckOutModal = ({
  modal,
  setModal,
  selectedProduct,
}: {
  modal: boolean;
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
  selectedProduct: {
    dp_id: string;
    name: string;
    description: string;
    price: string;
    product_image_url: string;
  };
}) => {
  const { setAdminWalletChange } = AdminContext();

  const [isContinue, setIsContinue] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "all",
    resolver: yupResolver(schema),
  });

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const formData = new FormData();
    formData.append("product", selectedProduct?.dp_id);
    formData.append("total_quantity", data.quantity);
    formData.append(
      "sub_total",
      (allData as unknown as { sub_total: string })?.sub_total
    );

    const response = await handleDeviceOrderAdd(formData);

    if (response?.status === "success") {
      toast.success("device order Created Successfully");
      reset();
      setModal(false);
      setAdminWalletChange(response);
    } else {
      toast.error(response?.message || "couldn't create device order.");
    }
  };

  const watchQuantity = watch("quantity");
  console.log("watchQuantity::: ", watchQuantity);

  const { allData } = useAdminGetData({
    URL: "control_panel/device-order/",
    payload: {
      product: selectedProduct?.dp_id,
      quantity: watchQuantity,
    },
    refresh: isContinue,
  });

  return (
    <>
      <ModalWrapper
        model={modal}
        modeltitle="Check Out"
        handleClose={() => {
          setModal(false);
          setIsContinue(false);
          reset();
        }}
      >
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="p-3 flex flex-col gap-3"
        >
          <div className="border border-grayBorder flex justify-between items-center gap-2 p-2 ">
            <div className="flex gap-2 items-center">
              <div className="w-[55px] h-[55px] border border-grayBorder">
                <Image
                  src={selectedProduct?.product_image_url}
                  alt=""
                  width={3000}
                  height={200}
                  className="w-[50px] h-[50px] object-cover"
                  unoptimized
                />
              </div>
              <div>
                <p className="text-font16 font-semibold capitalize">
                  {selectedProduct?.name}
                </p>
                <p
                  className="text-font12 font-medium "
                  dangerouslySetInnerHTML={{
                    __html:
                      selectedProduct?.description.length > 50
                        ? selectedProduct?.description.slice(0, 50) + "..."
                        : selectedProduct?.description,
                  }}
                />
              </div>
            </div>
            <p>₹{selectedProduct?.price}</p>
          </div>

          <div>
            <FormNumber
              inputLable="Quantity"
              inputname="quantity"
              register={register}
              errors={errors}
              mandatory={true}
            />
          </div>

          {!isContinue && (
            <button
              onClick={() => {
                if (watchQuantity === "" || Number(watchQuantity) < 1) {
                  toast.error("quantity should be greater than 0");
                  return;
                }
                setIsContinue(true);
              }}
              type="button"
              className="btn-red"
            >
              Continue
            </button>
          )}

          {isContinue && (
            <div className="flex flex-col border border-grayBorder divide-y divide-grayBorder">
              <div className="flex justify-between items-center p-1">
                <p className="text-font14 font-medium text-textColor capitalize">
                  product name
                </p>
                <p className="text-font14 font-semibold text-textColor">
                  {
                    (allData as unknown as { product_name: string })
                      ?.product_name
                  }
                </p>
              </div>
              <div className="flex justify-between items-center p-1">
                <p className="text-font14 font-medium text-textColor capitalize">
                  product price
                </p>
                <p className="text-font14 font-semibold text-textColor">
                  ₹
                  {
                    (allData as unknown as { product_price: string })
                      ?.product_price
                  }
                </p>
              </div>
              <div className="flex justify-between items-center p-1">
                <p className="text-font14 font-medium text-textColor capitalize">
                  total quantity
                </p>
                <p className="text-font14 font-semibold text-textColor">
                  {
                    (allData as unknown as { total_quantity: string })
                      ?.total_quantity
                  }
                </p>
              </div>
              <div className="flex justify-between items-center p-1">
                <p className="text-font14 font-medium text-textColor capitalize">
                  Sub Total
                </p>
                <p className="text-font14 font-semibold text-textColor">
                  ₹{(allData as unknown as { sub_total: string })?.sub_total}
                </p>
              </div>
            </div>
          )}

          {isContinue && (
            <div className="flex gap-2">
              <ModalButton
                isSubmitting={isSubmitting}
                handleClose={() => {
                  setModal(false);
                  setIsContinue(false);
                  reset();
                }}
              />
            </div>
          )}
        </form>
      </ModalWrapper>
    </>
  );
};

export default CheckOutModal;
