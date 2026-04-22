"use client";
import Image from "next/image";
import React, { useState } from "react";
import profileImage from "@/img/profileImage.jpg";
import ImageModal from "@/app/(admin)/_AdminComponent/ImageModal";
// import ImageModal from "@/app/(admin)/_AdminComponents/ImageModal";

const imageFields = [
  {
    label: "Aadhaar Image (Front)",
    key: "front_aadhaar_image",
    key2: "front_aadhaar_image_str",
  },
  {
    label: "Aadhaar Image (Back)",
    key: "back_aadhaar_image",
    key2: "back_aadhaar_image_str",
  },
  { label: "PAN Card", key: "pan_card_image", key2: "pan_card_image_str" },
  {
    label: "Passbook / Cheque",
    key: "passbook_cheque_image",
    key2: "passbook_cheque_image_str",
  },
  { label: "Shop (front)", key: "shop_image", key2: "shop_image_str" },
  { label: "Profile Image", key: "profile_image", key2: "profile_image_str" },
  {
    label: "Selfie with Upline",
    key: "upline_image",
    key2: "upline_image_str",
  },
];

const KycImages = ({
  KycInfoById,
}: {
  KycInfoById: Record<string, string> | null;
}) => {
  const [modal, setModal] = useState(false);
  const [imageUrl, setImageUrl] = useState<string>("");

  const docImages =
    (KycInfoById?.doc_images as unknown as Record<string, string>) || {};

  return (
    <>
      <ImageModal
        imageUrl={imageUrl}
        modal={modal}
        onClose={() => setModal(false)}
      />
      <div className="col-span-6 p-2 w-full h-full ">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
          {imageFields.map(({ label, key, key2 }) => (
            <div
              key={key}
              className="border border-grayBorder shadow-lg drop-shadow-lg"
            >
              <h1 className="font-semibold text-font14 p-2">{label}</h1>
              <div className="bg-foreground p-4">
                <Image
                  src={docImages[key] || docImages[key2] || profileImage}
                  alt={label.toLowerCase().replace(/\s+/g, "-")}
                  width={3000}
                  height={100}
                  quality={100}
                  className="object-contain w-[500px] h-[230px] cursor-pointer"
                  unoptimized
                  onClick={() => {
                    setImageUrl(
                      `${docImages[key] || docImages[key2] || profileImage}`
                    );
                    setModal(true);
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default KycImages;


// "use client";
// import React from "react";
// import Image, { StaticImageData } from "next/image";
// interface OverViewBoxProps {
//   title: string;
//   overviewImg: string | StaticImageData;
// }
// const KycImages = ({ title, overviewImg }: OverViewBoxProps) => {
//   return (
//     <div className="border border-lineColor w-full mb-3 bg-lineColor">
//       <div className="border-b border-lineColor px-3 py-2">
//         <label
//           htmlFor="label"
//           className="text-textColor text-font15 font-medium"
//         >
//           {title}
//         </label>
//       </div>
//       <div className="bg-grayColor p-3">
//         <div className="border-[3px] border-lineColor">
//           <Image
//             src={overviewImg}
//             width={0}
//             height={0}
//             alt=""
//             className="object-contain w-full"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default KycImages;
