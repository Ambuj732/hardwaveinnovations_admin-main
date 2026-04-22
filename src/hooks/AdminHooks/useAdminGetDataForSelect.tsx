import axios, { AxiosError } from "axios";
import { useCallback, useEffect, useMemo, useState } from "react";
import { handleBackToStart } from "@/apis/authApis/LoginApis";
import useAdminGetToken from "./useAdminGetToken";
import { ApiBaseUrl } from "@/lib/Base_url/APi";
import { AdminContext } from "@/context/AdminContext";

interface Props {
  URL: string;
  refresh?: string;
  label: string;
  label2?: string;
  value: string;
  payload?: { [key: string]: string | number };
}

const useAdminGetDataForSelect = ({
  URL,
  refresh,
  label,
  label2,
  value,
  payload,
}: Props) => {
  const { accesstoken, adminBybassToken } = useAdminGetToken();

  const { refreshAdminPage } = AdminContext();

  const [allData, setallData] = useState([]);
  const [Data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectSearchValue, setSelectSearchValue] = useState("");

  const fetchData = useCallback(async () => {
    setLoading(true);

    try {
      const existingObj = {
        page_number: 1,
        page_size: 20,
        search: selectSearchValue,
        ...payload,
      };

      const response = await axios.post(ApiBaseUrl + URL, existingObj, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${
            adminBybassToken ? adminBybassToken : accesstoken
          }`,
        },
      });

      const keyValueArray = response?.data?.data?.results.map(
        (group: { [key: string]: string }) => ({
          label: label2 ? `${group[label]} (${group[label2]})` : group[label],
          value: group[value],
        })
      );
      setallData(keyValueArray);
      setData(response?.data?.data?.results);
    } catch (error) {
      const errors = error as AxiosError<{
        message?: string;
        detail?: string;
        code?: string;
      }>;
      if (errors?.response?.data?.code == "token_not_valid") {
        window.location.reload();
      }
      if (
        errors?.response?.data?.detail == "Access Token is expired." ||
        errors?.response?.data?.detail == "Token is invalid or expired"
      ) {
        handleBackToStart();
      }
    } finally {
      setLoading(false);
    }
  }, [accesstoken, adminBybassToken, refreshAdminPage, refresh]);

  useEffect(() => {
    if (
      adminBybassToken
        ? adminBybassToken
        : accesstoken != "" && selectSearchValue
    ) {
      fetchData();
    }
  }, [accesstoken, adminBybassToken, selectSearchValue]);

  useEffect(() => {
    if (
      adminBybassToken
        ? adminBybassToken
        : accesstoken != "" && !selectSearchValue
    ) {
      fetchData();
    }
  }, [accesstoken, adminBybassToken, refreshAdminPage, refresh]);

  return useMemo(
    () => ({
      allData,
      loading,
      Data,
      setSelectSearchValue,
    }),
    [allData, Data, loading, selectSearchValue]
  );
};

export default useAdminGetDataForSelect;
