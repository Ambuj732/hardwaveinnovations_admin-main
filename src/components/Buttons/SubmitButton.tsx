import React from "react";
import ButtonLoader from "./ButtonLoader";

const SubmitButton = ({
  isSubmitting,
  btnName,
  disabled,
}: {
  isSubmitting: boolean;
  btnName?: string;
  disabled?: boolean;
}) => {
  return (
    <>
      <div className="flex justify-start items-center ">
        <button
          className="redBtn min-w-[150px]"
          type="submit"
          disabled={isSubmitting || disabled}
        >
          {isSubmitting ? <ButtonLoader /> : btnName ?? "Submit"}
        </button>
      </div>
    </>
  );
};

export default SubmitButton;
