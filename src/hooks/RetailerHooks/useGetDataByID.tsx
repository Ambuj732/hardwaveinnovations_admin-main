import { handleBackToStart } from "@/apis/authApis/LoginApis";
import { ApiBaseUrl } from "@/lib/Base_url/APi";
import axios, { AxiosError } from "axios";
import { useCallback, useEffect, useMemo, useState } from "react";
import useGetToken from "./useGetToken";
import GetSpIdLocal from "@/app/(retailers)/_components/GetSpIdLocal";
import { RetailerContext } from "@/context/RetailerContext";

interface Props {
  URL: string;
  refresh?: string;
  payload: { [key: string]: string | number };
}

interface ApiResponse<T> {
  data: T;
}

const useGetDataByID = <T,>({ URL, refresh, payload }: Props) => {
  const { accesstoken, adminBybassToken } = useGetToken();
  const { spId } = GetSpIdLocal();
  const [fullData, setFullData] = useState<ApiResponse<T> | null>(null);
  const [allData, setallData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);

  const { RetailerRefresh, refreshRetailerPage } = RetailerContext();

  const fetchData = useCallback(async () => {
    setLoading(true);
    const existingObj = {
      page_number: 1,
      page_size: 20,
      sp_id: spId,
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
    RetailerRefresh,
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
    RetailerRefresh,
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

export default useGetDataByID;
