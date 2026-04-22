import { handleBackToStart } from "@/apis/authApis/LoginApis";
import React from "react";

const BackToLogin = () => {
  return (
    <>
      <div className="text-font15 font-semibold uppercase text-textColor text-center cursor-pointer">
        Back in to ?{" "}
        <span
          onClick={async () => {
            localStorage.removeItem("forgotPassword");
            localStorage.removeItem("isotp");
            await handleBackToStart();
          }}
          className="text-redColor hover:text-textColor "
        >
          Log in
        </span>
      </div>
    </>
  );
};

export default BackToLogin;
