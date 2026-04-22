"use client";
import { useEffect, useMemo, useState } from "react";

const useDistributorGetToken = () => {
  const [accesstoken, setAccesstoken] = useState("");
  const [adminBybassToken, setAdminBybassToken] = useState("");

  useEffect(() => {
    const getCookieValue = (name: string) => {
      const cookies = document.cookie.split("; ");
      const cookie = cookies.find((c) => c.startsWith(`${name}=`));
      return cookie ? cookie.split("=")[1] : null;
    };

    setAccesstoken(getCookieValue("accessToken") || "");
    setAdminBybassToken(getCookieValue("adminBybassToken") || "");
  }, [accesstoken, adminBybassToken]);

  return useMemo(
    () => ({
      accesstoken,
      adminBybassToken,
    }),
    [accesstoken, adminBybassToken]
  );
};

export default useDistributorGetToken;
