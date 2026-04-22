import axios, { AxiosError } from "axios";
import { useCallback, useEffect, useMemo, useState } from "react";
import { handleBackToStart } from "@/apis/authApis/LoginApis";
import { DistributorContext } from "@/context/DistributorContext";
import useDistributorGetToken from "./useDistributorGetToken";
import { ApiBaseUrl } from "@/lib/Base_url/APi";

interface Props {
  URL: string;
  refresh?: string | number | undefined | unknown;
}

/**
 * Generic hook to fetch data from an API endpoint
 * @template T - The type of data returned by the API
 */
const useDistributorAllGetData = <T extends Record<string, unknown>>({
  URL,
  refresh,
}: Props) => {
  const { refreshRetailerPage, distributorWalletChange } = DistributorContext();

  const { accesstoken, adminBybassToken } = useDistributorGetToken();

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
    refreshRetailerPage,
    refresh,
    distributorWalletChange,
  ]);

  useEffect(() => {
    if ((accesstoken ? accesstoken : adminBybassToken) != "") {
      fetchData();
    }
  }, [
    accesstoken,
    adminBybassToken,
    refreshRetailerPage,
    refresh,
    distributorWalletChange,
  ]);

  return useMemo(
    () => ({
      allData,
      loading,
    }),
    [allData, loading]
  );
};

export default useDistributorAllGetData;
