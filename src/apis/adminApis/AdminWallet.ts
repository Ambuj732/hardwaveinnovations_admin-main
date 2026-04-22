"use server";
import axios, { AxiosError } from "axios";
import { GetAnyToken, GetHost } from "../extraApis/GetAnyToken";
import { ApiBaseUrl } from "@/lib/Base_url/APi";

export const handleAdminFundRequestServiceFormUpdate = async (
  data: FormData
) => {
  const token = await GetAnyToken();
  const host = await GetHost();

  try {
    const response = await axios.put(
      `${ApiBaseUrl + "control_panel/admin/fund-request/"}`,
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
export const handleAdminFundRequestServiceForm = async (data: FormData) => {
  const token = await GetAnyToken();
  const host = await GetHost();

  try {
    const response = await axios.post(
      `${ApiBaseUrl + "control_panel/admin/fund-request/"}`,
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
