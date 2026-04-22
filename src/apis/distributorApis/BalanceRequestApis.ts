"use server";
import { ApiBaseUrl } from "@/lib/Base_url/APi";
import axios, { AxiosError } from "axios";
import { GetAnyToken, GetHost } from "../extraApis/GetAnyToken";

export const handleBalanceRequestModal = async (data: FormData) => {
  const token = await GetAnyToken();
  const host = await GetHost();

  try {
    const response = await axios.put(
      `${ApiBaseUrl + "admin_hub/balance-req/transaction/"}`,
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
    return errors.response?.data;
  }
};
