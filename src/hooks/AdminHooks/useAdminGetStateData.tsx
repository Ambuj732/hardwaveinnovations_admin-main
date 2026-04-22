"use client";

import { getToken } from "@/apis/authApis/ExtraLogin";
import { ApiBaseUrl } from "@/lib/Base_url/APi";
import axios, { AxiosError } from "axios";
import { useCallback, useEffect, useMemo, useState } from "react";

interface Props {
  URL: string;
  refresh?: string;
  label: string;
  value: string;
  label2?: string;
}

const useAdminGetStateData = ({ URL, refresh, label, value, label2 }: Props) => {
  const [allData, setallData] = useState([]);
  const [Data, setData] = useState([]);

  const [accesstoken, setAccesstoken] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);

    try {
      const existingObj = {
        page_number: 1,
        page_size: 20,
      };

      const response = await axios.post(ApiBaseUrl + URL, existingObj, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${accesstoken}`,
        },
      });
      const keyValueArray = response?.data?.data?.map(
        (group: { [key: string]: string }) => ({
          // label: group[label],
          label: label2 ? `${group[label]} - ${group[label2]}` : group[label],
          value: group[value],
        })
      );
      setallData(keyValueArray);
      setData(response?.data?.data);
    } catch (error) {
      const errors = error as AxiosError<{
        message?: string;
        detail?: string;
        code?: string;
      }>;
      if (errors?.response?.data?.code == "token_not_valid") {
        window.location.reload();
      }
    } finally {
      setLoading(false);
    }
  }, [accesstoken, refresh]);

  useEffect(() => {
    async function fetchToken() {
      const token = await getToken();
      if (token) {
        setAccesstoken(token);
      }
    }
    fetchToken();
  }, []);

  useEffect(() => {
    if (accesstoken != "") {
      fetchData();
    }
  }, [accesstoken, refresh]);

  return useMemo(
    () => ({
      allData,
      loading,
      Data,
    }),
    [allData, Data, loading]
  );
};

export default useAdminGetStateData;
