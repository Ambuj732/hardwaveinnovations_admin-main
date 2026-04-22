import { handleBackToStart } from "@/apis/authApis/LoginApis";
import React from "react";

const BackToLogin = () => {
  return (
    <>
      <div className="text-font14 text-textColor font-semibold text-center py-2">
        Back to
        <span
          className="text-redColor font-bold ml-1 cursor-pointer"
          // Clear cookies on click
          onClick={async () => {
            localStorage.removeItem("forgotPassword");
            localStorage.removeItem("isotp");
            await handleBackToStart();
          }}
        >
          <span>login?</span>
        </span>
      </div>
    </>
  );
};

export default BackToLogin;
