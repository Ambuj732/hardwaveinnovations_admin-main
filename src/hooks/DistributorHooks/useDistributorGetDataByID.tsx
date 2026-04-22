import axios, { AxiosError } from "axios";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ApiBaseUrl } from "@/lib/Base_url/APi";
import { handleBackToStart } from "@/apis/authApis/LoginApis";
// import GetSpIdLocal from "@/app/(retailers)/_components/GetSpIdLocal";
// import useGetToken from "../RetailerHooks/useGetToken";
import { DistributorContext } from "@/context/DistributorContext";
import useDistributorGetToken from "./useDistributorGetToken";

interface Props {
  URL: string;
  refresh?: string;
  payload: { [key: string]: string | number };
}

interface ApiResponse<T> {
  data: T;
}

const useDistributorGetDataByID = <T,>({ URL, refresh, payload }: Props) => {
  const { accesstoken, adminBybassToken } = useDistributorGetToken();
  // const { spId } = GetSpIdLocal();
  const [fullData, setFullData] = useState<ApiResponse<T> | null>(null);
  const [allData, setallData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);

  const { distributorWalletChange, refreshRetailerPage } = DistributorContext();

  const fetchData = useCallback(async () => {
    setLoading(true);
    const existingObj = {
      page_number: 1,
      page_size: 20,
      // sp_id: spId,
      ...payload,
    };
    try {
      const response = await axios.post(ApiBaseUrl + URL, existingObj, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${
            accesstoken ? accesstoken : adminBybassToken
          }`,
        },
      });

      setallData(response?.data?.data?.results);
      setFullData(response?.data);
    } catch (error) {
      const errors = error as AxiosError<{ message?: string; detail?: string }>;
      if (
        errors?.response?.data?.detail == "Access Token is expired." ||
        errors?.response?.data?.detail == "Token is invalid or expired"
      ) {
        handleBackToStart();
      }
    } finally {
      setLoading(false);
    }
  }, [
    accesstoken,
    adminBybassToken,
    distributorWalletChange,
    refreshRetailerPage,
    refresh,
  ]);

  useEffect(() => {
    if (adminBybassToken ? adminBybassToken : accesstoken != "") {
      fetchData();
    }
  }, [
    accesstoken,
    adminBybassToken,
    distributorWalletChange,
    refreshRetailerPage,
    refresh,
  ]);

  return useMemo(
    () => ({
      allData,
      setallData,
      fullData,
      setFullData,
      loading,
    }),
    [allData, fullData, loading]
  );
};

export default useDistributorGetDataByID;
