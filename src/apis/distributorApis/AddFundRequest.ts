"use server";
import { ApiBaseUrl } from "@/lib/Base_url/APi";
import { GetAnyToken, GetHost } from "../extraApis/GetAnyToken";
import axios, { AxiosError } from "axios";

export const handleFundRequestServiceForm = async (data: FormData) => {
  const token = await GetAnyToken();
  const host = await GetHost();

  try {
    const response = await axios.post(
      `${ApiBaseUrl + "admin_hub/retailers/fund-request/"}`,
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
          domain: host,
        },
      }
    );
    return response.data;
  } catch (error) {
    const errors = error as AxiosError<{ message?: string; detail?: string }>;
    return errors?.response?.data;
  }
};

export const handleFundRequestServiceFormUpdate = async (data: FormData) => {
  const token = await GetAnyToken();
  const host = await GetHost();

  try {
    const response = await axios.put(
      `${ApiBaseUrl + "admin_hub/retailers/fund-request/"}`,
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
          domain: host,
        },
      }
    );
    return response.data;
  } catch (error) {
    const errors = error as AxiosError<{ message?: string; detail?: string }>;
    return errors?.response?.data;
  }
};
