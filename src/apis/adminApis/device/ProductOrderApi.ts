"use server";

import { GetAnyToken, GetHost } from "@/apis/extraApis/GetAnyToken";
import { ApiBaseUrl } from "@/lib/Base_url/APi";
import axios, { AxiosError } from "axios";

export async function handleDeviceOrderAdd(formData: FormData) {
  const token = await GetAnyToken();
  const host = await GetHost();

  try {
    const result = await axios.post(
      ApiBaseUrl + "control_panel/device-order/",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
          domain: host,
        },
      }
    );
    if (result.data.status === "success") {
      return result.data;
    }
  } catch (error) {
    const errors = error as AxiosError<{
      message?: string;
      detail?: string;
      status?: string;
    }>;
    return errors?.response?.data;
  }
}

export async function handleDeviceOrderCancel(formData: FormData) {
  const token = await GetAnyToken();
  const host = await GetHost();

  try {
    const result = await axios.put(
      ApiBaseUrl + "control_panel/device-order/",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
          domain: host,
        },
      }
    );
    if (result.data.status === "success") {
      return result.data;
    }
  } catch (error) {
    const errors = error as AxiosError<{
      message?: string;
      detail?: string;
      status?: string;
    }>;
    return errors?.response?.data;
  }
}
