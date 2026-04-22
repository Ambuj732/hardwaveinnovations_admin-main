"use client";
import axios, { AxiosError } from "axios";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ApiBaseUrl } from "@/lib/Base_url/APi";
import { handleBackToStart } from "@/apis/authApis/LoginApis";
import moment from "moment";
import useDistributorGetToken from "./useDistributorGetToken";
import { DistributorContext } from "@/context/DistributorContext";

interface Props {
  URL: string;
  refresh?: boolean | string | number;
  refreshPage?: boolean | string | number;
  payload?: { [key: string]: string | number | boolean | string[] };
}

const useDistributorGetData = ({
  URL,
  refresh,
  payload,
  refreshPage,
}: Props) => {
  const [allData, setallData] = useState([]);
  const [total_pages, setTotal_pages] = useState(0);
  const [current_page, setCurrent_page] = useState(0);
  const [total_items, setTotal_items] = useState(0);
  const [search, setSearch] = useState("");
  const [page_size, setpage_size] = useState(20);
  const [page_number, setpage_number] = useState(1);
  const [dateSelect, setDateSelect] = useState("select date");
  const [dataSize, setDataSize] = useState(0);
  const [fullResponse, setFullResponse] = useState({});
  const [loading, setLoading] = useState(true);
  const [filterData, setFilterData] = useState<{
    days: string;
    transaction_status: string;
    fromDate: Date | null;
    toDate: Date | null;
    start_date: Date | null;
    end_date: Date | null;
    filter_date_value: string;
  }>({
    days: "",
    transaction_status: "",
    fromDate: null,
    toDate: null,
    start_date: null,
    end_date: null,
    filter_date_value: "",
  });

  const { accesstoken, adminBybassToken } = useDistributorGetToken();
  const { refreshRetailerPage, distributorWalletChange } = DistributorContext();

  const fetchData = useCallback(async () => {
    setLoading(true);

    try {
      const existingObj = {
        page_number: page_number,
        page_size: page_size,
        ...(dateSelect && { date_filter: dateSelect }),
        ...(search && { page_number: 1, search: search }),
        ...(filterData?.start_date && {
          start_date: moment(filterData?.start_date).format("YYYY-MM-DD"),
          date_filter: "custom",
        }),
        ...(filterData?.end_date && {
          end_date: moment(filterData.end_date).format("YYYY-MM-DD"),
        }),
        ...(filterData?.filter_date_value && {
          date_filter: filterData.filter_date_value,
        }),
        ...(filterData?.transaction_status && {
          transaction_status: filterData.transaction_status,
        }),
        ...payload,
      };
      // post(arg1, arg2, arg3)
      const response = await axios.post(ApiBaseUrl + URL, existingObj, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${
            adminBybassToken ? adminBybassToken : accesstoken
          }`,
        },
      });
      setFullResponse(response?.data);
      setallData(response?.data?.data?.results);
      setDataSize(response?.data?.data?.results?.length);
      setTotal_pages(response.data.data.total_pages);
      setCurrent_page(response.data.data.current_page);
      setTotal_items(response.data.data.total_items);
    } catch (error) {
      setDataSize(0);
      setallData([]);
      setTotal_pages(0);
      setCurrent_page(0);
      setTotal_items(0);
      setLoading(false);
      setFullResponse({});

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
  }, [
    accesstoken,
    refresh,
    adminBybassToken,
    refreshRetailerPage,
    distributorWalletChange,
    page_size,
    search,
    page_number,
    refreshPage,
    filterData,
    dateSelect,
  ]);

  // debouncing functionality
  useEffect(() => {
    const handler = setTimeout(() => {
      if ((accesstoken ? accesstoken : adminBybassToken != "") && search) {
        fetchData();
      }
    }, 400);

    return () => {
      clearTimeout(handler);
    };
  }, [accesstoken, adminBybassToken, search]);

  useEffect(() => {
    if ((accesstoken ? accesstoken : adminBybassToken != "") && !search) {
      fetchData();
    }
  }, [
    accesstoken,
    adminBybassToken,
    refreshRetailerPage,
    distributorWalletChange,
    refresh,
    page_size,
    page_number,
    search,
    refreshPage,
    filterData,
    dateSelect,
  ]);

  return useMemo(
    () => ({
      allData,
      setallData,
      loading,
      total_pages,
      current_page,
      total_items,
      setCurrent_page,
      search,
      setSearch,
      page_size,
      setpage_size,
      fullResponse,
      page_number,
      setpage_number,

      dataSize,
      setDataSize,

      filterData,
      setFilterData,

      dateSelect,
      setDateSelect,
    }),
    [
      allData,
      total_pages,
      current_page,
      loading,
      total_items,
      page_size,
      dataSize,
      fullResponse,
      filterData,
      dateSelect,
      page_number,
      search,
      distributorWalletChange,
    ]
  );
};

export default useDistributorGetData;
