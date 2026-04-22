"use server";
import axios, { AxiosError } from "axios";
import { GetAnyToken, GetHost } from "../extraApis/GetAnyToken";
import { ApiBaseUrl } from "@/lib/Base_url/APi";

export const handleReverseTransaction = async (data: FormData) => {
  const token = await GetAnyToken();
  const host = await GetHost();

  try {
    const response = await axios.post(
      `${ApiBaseUrl + "admin_hub/admin/service/charges/reverse/"}`,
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
