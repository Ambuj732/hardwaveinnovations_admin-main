import ModalWrapper from "@/components/modal/ModalWrapper";
import Image from "next/image";
import React from "react";

const ImageModal = ({
  imageUrl,
  onClose,
  modal,
}: {
  imageUrl: string;
  onClose: () => void;
  modal: boolean;
}) => {
  return (
    <>
      <ModalWrapper
        model={modal}
        modeltitle="image overview"
        handleClose={onClose}
      >
        <div className="p-5 relative">
          <Image src={imageUrl} alt="" width={500} height={500} unoptimized />
        </div>
      </ModalWrapper>
    </>
  );
};

export default ImageModal;
