"use server";
import axios, { AxiosError } from "axios";
import { GetAnyToken, GetHost } from "./GetAnyToken";
import { ApiBaseUrl } from "@/lib/Base_url/APi";

export const handelDelete = async (url: string, formData: FormData) => {
  const token = await GetAnyToken();
  const host = await GetHost();

  try {
    const result = await axios.delete(ApiBaseUrl + `${url}`, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
        domain: host,
      },
      data: formData,
    });

    return result.data;
  } catch (error) {
    const errors = error as AxiosError<{
      message?: string;
      detail?: string;
      status?: string;
    }>;
    return errors?.response?.data;
  }
};
