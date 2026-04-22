import ModalWrapper from "@/components/modal/ModalWrapper";
import Image from "next/image";
import React from "react";
import ConfirmImg from "@/images/deleteModal.svg";
import { handleDeviceOrderCancel } from "@/apis/adminApis/device/ProductOrderApi";
import toast from "react-hot-toast";
import { AdminContext } from "@/context/AdminContext";

const CancelModal = ({
  modal,
  setModal,
  do_id,
}: {
  modal: boolean;
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
  do_id: string;
}) => {
  const { setAdminWalletChange } = AdminContext();
  const [loading, setLoading] = React.useState(false);

  const handleCancel = async () => {
    setLoading(true);
    const formData = new FormData();
    formData.append("order_status", "CANCELLED");
    formData.append("do_id", do_id);

    const response = await handleDeviceOrderCancel(formData);
    if (response?.status === "success") {
      setModal(false);
      setLoading(false);
      setAdminWalletChange(new Date()?.toString());
      toast.success(response?.message);
    } else {
      toast.error(response?.message || "couldn't cancel order.");
      setLoading(false);
    }
  };
  return (
    <>
      <ModalWrapper model={modal} modeltitle="Cancel Order">
        <div className="p-5 space-y-2">
          <div className="flex justify-center items-center">
            <Image
              src={ConfirmImg}
              width={200}
              height={200}
              alt="Confirmation"
            />
          </div>
          <p>Are you sure you want to cancel this order?</p>
          <div className="flex justify-center items-center gap-2">
            <button
              type="button"
              onClick={() => setModal(false)}
              className="btn-red"
            >
              Cancel
            </button>
            <button type="button" onClick={handleCancel} className="btn-red">
              {loading ? "Canceling..." : "Confirm"}
            </button>
          </div>
        </div>
      </ModalWrapper>
    </>
  );
};

export default CancelModal;
