import React from "react";
import { RxCross2 } from "react-icons/rx";
import toast from "react-hot-toast";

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
    <div className="max-w-full  w-full lg:order-2 mb-3 md:mb-0 ">
      <p className="text-font14 text-textColor mb-1 capitalize">
        {label}
        {mandatory && (
          <span className="text-redColor text-font14 ms-[2px]">*</span>
        )}
      </p>
      <div
        className={`border border-lineColor bg-transparent px-3 h-[40px] rounded-[4px] outline-none w-full text-font14 placeholder:text-textColor/30 focus:bg-lineColor/20 placeholder:capitalize disabled:bg-lineColor/30 disabled:cursor-not-allowed ${
          dragActive ? "bg-gray-200" : ""
        } ${className}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="relative">
          {file ? (
            <div className="flex justify-start items-center gap-2">
              <p className="max-w-[70%] truncate text-font14">{file?.name}</p>
              <div
                className="border rounded-full border-red-600"
                onClick={handleRemoveImage}
              >
                <RxCross2 className="text-red-600" />
              </div>
            </div>
          ) : (
            <p className="text-font14 text-gray-700 font-light">Select Image</p>
          )}
        </div>
        <input
          type="file"
          id={label}
          // id="fileInput"
          className="inputFile border border-lineColor bg-transparent px-2 py-[6px] rounded-[4px] outline-none w-full text-font14 placeholder:text-textColor/30 focus:bg-lineColor/20"
          onChange={handleFileSelect}
          accept="image/*"
        />
        <label
          // htmlFor="fileInput"
          htmlFor={label}
          className={`button cursor-pointer ${class1}`}
        >
          CHOOSE FILE
        </label>
      </div>
    </div>
  );
};

export default ImageUploaderHorizontal;
