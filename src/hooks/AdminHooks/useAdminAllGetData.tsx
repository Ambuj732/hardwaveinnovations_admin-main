import axios, { AxiosError } from "axios";
import { useCallback, useEffect, useMemo, useState } from "react";
import useAdminGetToken from "./useAdminGetToken";
import { ApiBaseUrl } from "@/lib/Base_url/APi";
import { handleBackToStart } from "@/apis/authApis/LoginApis";

interface Props {
  URL: string;
  refresh?: string | number | undefined | unknown;
}

const useAdminAllGetData = <T extends Record<string, unknown>>({
  URL,
  refresh,
}: Props) => {

  const { accesstoken, adminBybassToken } = useAdminGetToken();

  const [allData, setallData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);

    try {
      const response = await axios.get(ApiBaseUrl + URL, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${
            adminBybassToken ? adminBybassToken : accesstoken
          }`,
        },
      });
      setallData(response?.data?.data || null);
    } catch (error) {
      const errors = error as AxiosError<{ message?: string; detail?: string }>;
      if (
        errors?.response?.data?.detail == "Access Token is expired." ||
        errors?.response?.data?.detail == "Token is invalid or expired"
      ) {
        // window.location.reload();
        handleBackToStart();
      }
    } finally {
      setLoading(false);
    }
  }, [
    accesstoken,
    adminBybassToken,
    refresh,
  ]);

  useEffect(() => {
    if ((accesstoken ? accesstoken : adminBybassToken) != "") {
      fetchData();
    }
  }, [
    accesstoken,
    adminBybassToken,
    refresh,
  ]);

  return useMemo(
    () => ({
      allData,
      loading,
    }),
    [allData, loading]
  );
};

export default useAdminAllGetData;
