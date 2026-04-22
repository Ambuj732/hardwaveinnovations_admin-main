import Image from "next/image";
import React, { useState } from "react";

const ImageUpload = ({ image, setImage }: { image: File | null; setImage: React.Dispatch<React.SetStateAction<File | null>> }) => {
  // const [image, setImage] = useState<File | null>(null);
  // const [imagePreview, setImagePreview] = useState<string | null>(null);
  // const fileInputRef = useRef<HTMLInputElement>(null);

  // const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const file = e.target.files?.[0];
  //   if (file) {
  //     const imageUrl = URL.createObjectURL(file);
  //     setImagePreview(imageUrl);
  //   }
  // };

  // const handleUploadClick = () => {
  //   fileInputRef.current?.click();
  // };

  // const handleRemoveImage = () => {
  //   setImagePreview(null);
  //   if (fileInputRef.current) {
  //     fileInputRef.current.value = "";
  //   }
  // };
  return (
    <>
      {/* <div className="w-full ">
        <div className=" px-3 py-2 w-full">
          <p className="text-font14 text-textColor mb-1 font-normal">
            {imageLabel}
          </p>
          <div className="flex items-center justify-start w-full gap-x-3">
            <button
              type="button"
              className="SmallBtn !w-auto"
              onClick={handleUploadClick}
            >
              Upload image
            </button>
            <button
              type="button"
              className="SmallBtn !w-auto"
              onClick={handleRemoveImage}
            >
              Remove image
            </button>
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleImageChange}
              style={{ display: "none" }}
            />
          </div>
        </div>

        {imagePreview && (
          <div className="p-3 w-full">
            <div className="w-full bg-grayColor border border-lineColor p-3 rounded-md">
              <Image
                src={imagePreview}
                width={250}
                height={250}
                alt="Uploaded preview"
                className="max-h-[252px] max-w-[250px] w-full flex mx-auto object-contain"
              />
            </div>
          </div>
        )}
      </div> */}

      <div className="p-4 h-full">
        <p className="mb-1 text-textColor text-font14 font-medium">
          Upload Photo
        </p>
        <input
          type="file"
          id="fileInput"
          className="hidden cursor-pointer bg-red-300"
          onChange={(e) => {
            setImage(e.target.files?.[0] || null);
          }}
          accept={"image/*,"}
        />

        <div className="grid grid-cols-2 px-2 gap-2 w-full">
          <label
            htmlFor="fileInput"
            className="btn-red cursor-pointer !min-h-1"
          >
            UPLOAD
          </label>

          <a
            type="button"
            className="btn-red !min-h-1"
            onClick={() => setImage(null)}
          >
            remove
          </a>
        </div>
        {image && (
          <div className=" p-2 flex items-center justify-center">
            <Image
              src={URL.createObjectURL(image)}
              alt="Uploaded Image"
              width={200}
              height={200}
              className="w-[250px] h-[250px] object-contain"
              unoptimized
            />
          </div>
        )}
      </div>
    </>
  );
};

export default ImageUpload;
