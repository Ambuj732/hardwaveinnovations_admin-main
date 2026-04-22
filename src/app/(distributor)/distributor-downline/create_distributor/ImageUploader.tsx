import React from "react";
import { RxCross2 } from "react-icons/rx";
import Image from "next/image";
import toast from "react-hot-toast";
import { PiUploadFill } from "react-icons/pi";
import InputLable from "../../_DistComponents/forminputs/InputLable";

// Define the props for the component
interface ImageUploaderProps {
  file: File | null;
  onFileChange: (file: File | null) => void;
  label: string;
  handleRemoveImage: () => void;
  class1: string;
  mandatory?: boolean;
  className?: string;
}
const ImageUploader: React.FC<ImageUploaderProps> = ({
  file,
  onFileChange,
  label,
  handleRemoveImage,
  class1,
  mandatory,
  className,
}) => {
  const [dragActive, setDragActive] = React.useState(false);

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragActive(false);

    if (event.dataTransfer.files && event.dataTransfer.files[0]) {
      const uploadedFile = event.dataTransfer.files[0];
      onFileChange(uploadedFile);
    }
  };
  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (file) {
      toast.error("file is already selected");
      return;
    }
    if (event.target.files && event.target.files[0]) {
      const selectedFile = event.target.files[0];
      onFileChange(selectedFile);
    }
  };

  return (
    <div className="max-w-full md:max-w-[200px] w-full lg:order-2 mb-3 md:mb-0 ">
      <InputLable inputLable={label} mandatory={mandatory} />
      <div
        className={`border border-grayBorder rounded-sm p-5 flex flex-col justify-center items-center gap-y-2 ${
          dragActive ? "bg-gray-200" : ""
        } ${className}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="relative">
          {file ? (
            <>
              <div
                className="absolute -right-5 -top-2 cursor-pointer"
                onClick={handleRemoveImage}
              >
                <RxCross2 className="text-redColor border border-redColor rounded-full " />
              </div>
              <Image
                width={100}
                height={100}
                src={URL.createObjectURL(file)}
                alt="Profile"
                className="size-[50px] object-cover "
                unoptimized
              />
            </>
          ) : (
            <PiUploadFill fill="#c2272c" className="size-[40px]" />
          )}
        </div>
        <p className="text-font12 text-center">
          Drag and drop an image here or click
        </p>
        <input
          type="file"
          id={label}
          className="hidden"
          onChange={handleFileSelect}
          accept="image/*"
        />
        <label htmlFor={label} className={`btn-red cursor-pointer ${class1}`}>
          UPLOAD
        </label>
      </div>
    </div>
  );
};

export default ImageUploader;
