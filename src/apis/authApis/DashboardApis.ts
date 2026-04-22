"use server";

import axios, { AxiosError } from "axios";
import { GetAnyToken, GetHost } from "../extraApis/GetAnyToken";
import { ApiBaseUrl } from "@/lib/Base_url/APi";

export async function getDashboardLogindata() {
  const token = await GetAnyToken();
  const host = await GetHost();
  try {
    const result = await axios.get(
      ApiBaseUrl + "admin_hub/user/dashboard/log/",
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
          domain: host,
        },
      }
    );
    if (result.data.status === "success") {
      return { st: true, msg: result.data.message, data: result.data.data };
    } else {
      return { st: false, msg: `${result.data.message}` };
    }
  } catch (error) {
    const errors = error as AxiosError<{
      message?: string;
      detail?: string;
      status?: string;
    }>;
    if (errors?.response?.data)
      if (errors?.response?.data?.status === "fail") {
        return { st: "fail", msg: errors?.response?.data?.message };
      }
    return { st: false, msg: errors?.response?.data?.message };
  }
}