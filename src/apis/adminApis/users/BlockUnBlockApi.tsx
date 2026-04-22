"use server";
import { GetAnyToken, GetHost } from "@/apis/extraApis/GetAnyToken";
import { ApiBaseUrl } from "@/lib/Base_url/APi";
import axios, { AxiosError } from "axios";

export const handelBlockUnBlock = async ({ formData }: { formData: FormData }) => {
  const token = await GetAnyToken();
  const host = await GetHost();

  try {
    const result = await axios.delete(
      ApiBaseUrl + `/admin_hub/user/block_unblock/`,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
          domain: host,
        },
        data: formData,
      }
    );
    if (result?.data?.status === "success") {
      return result.data.message;
    }
  } catch (error) {
    const errors = error as AxiosError<{
      message?: string;
      detail?: string;
    }>;
    return errors?.response?.data;
  }
};
