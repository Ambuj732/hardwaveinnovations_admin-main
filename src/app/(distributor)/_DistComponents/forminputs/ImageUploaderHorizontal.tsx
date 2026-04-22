import React from "react";
import { RxCross2 } from "react-icons/rx";
import toast from "react-hot-toast";
import InputLable from "./InputLable";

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
const ImageUploaderHorizontal: React.FC<ImageUploaderProps> = ({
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
      const uploadedFile: File = event.dataTransfer.files[0];
      onFileChange(uploadedFile);
    }
  };
  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (file) {
      toast.error("file is already selected");
      return;
    }
    if (event.target.files && event.target.files[0]) {
      const selectedFile: File = event.target.files[0];
      onFileChange(selectedFile);
    }
  };

  return (
    <div className="max-w-full  w-full lg:order-2 mb-2 md:mb-0 ">
      <InputLable inputLable={label} mandatory={mandatory} />
      <div
        className={`border border-grayBorder rounded-md py-1 px-2 w-full flex justify-between items-center ${
          dragActive ? "bg-gray-200" : ""
        } ${className}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="relative">
          {file ? (
            <div className="flex justify-start items-center gap-2">
              <p className="max-w-[70%] truncate text-[14px]">{file?.name}</p>
              <div
                className="border rounded-full border-redColor"
                onClick={handleRemoveImage}
              >
                <RxCross2 className="text-redColor" />
              </div>
            </div>
          ) : (
            <p className="text-[14px] text-gray-700 font-light">Select Image</p>
          )}
        </div>
        <input
          type="file"
          id={label}
          // id="fileInput"
          className="hidden"
          onChange={handleFileSelect}
          accept="image/*"
        />
        <label
          // htmlFor="fileInput"
          htmlFor={label}
          className={`redBtn !w-fit cursor-pointer ${class1}`}
        >
          CHOOSE FILE
        </label>
      </div>
    </div>
  );
};

export default ImageUploaderHorizontal;
