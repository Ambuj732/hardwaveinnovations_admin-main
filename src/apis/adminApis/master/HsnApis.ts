"use server";
import axios, { AxiosError } from "axios";
import { GetAnyToken, GetHost } from "@/apis/extraApis/GetAnyToken";
import { ApiBaseUrl } from "@/lib/Base_url/APi";
export async function handleHsnAddModel(formData: FormData) {
  const token = await GetAnyToken();
  const host = await GetHost();

  try {
    const result = await axios.post(
      ApiBaseUrl + "admin_hub/master/hsn-sac/",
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

export async function handleHsnUpdateModel(Data: FormData) {
  const accessToken = await GetAnyToken();
  const host = await GetHost();
  try {
    const result = await axios.put(
      ApiBaseUrl + "admin_hub/master/hsn-sac/",
      Data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${accessToken}`,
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
