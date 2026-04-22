"use client";
import axios, { AxiosError } from "axios";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ApiBaseUrl } from "@/lib/Base_url/APi";
import { handleBackToStart } from "@/apis/authApis/LoginApis";
import { AdminContext } from "@/context/AdminContext";
import useAdminGetToken from "./useAdminGetToken";

interface Props {
  URL: string;
  refresh?: string;
  payload: { [key: string]: string | number };
}

interface ApiResponse<T> {
  data: T;
}

const useAdminGetDataByID = <T,>({ URL, refresh, payload }: Props) => {
  const { accesstoken, adminBybassToken } = useAdminGetToken();
  const [fullData, setFullData] = useState<ApiResponse<T> | null>(null);
  const [allData, setallData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);

  const { adminWalletChange, refreshAdminPage } = AdminContext();

  const fetchData = useCallback(async () => {
    setLoading(true);
    const existingObj = {
      page_number: 1,
      page_size: 20,
      ...payload,
    };
    try {
      const response = await axios.post(ApiBaseUrl + URL, existingObj, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${accesstoken ? accesstoken : adminBybassToken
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
    adminWalletChange,
    refreshAdminPage,
    refresh,
  ]);

  useEffect(() => {
    if (adminBybassToken ? adminBybassToken : accesstoken != "") {
      fetchData();
    }
  }, [
    accesstoken,
    adminBybassToken,
    adminWalletChange,
    refreshAdminPage,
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

export default useAdminGetDataByID;
