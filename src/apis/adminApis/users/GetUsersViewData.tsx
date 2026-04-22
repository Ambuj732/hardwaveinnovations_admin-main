"use server";
import axios, { AxiosError } from "axios";
import { GetAnyToken, GetHost } from "@/apis/extraApis/GetAnyToken";
import { ApiBaseUrl } from "@/lib/Base_url/APi";

const ServerGetDataByID = async ({
  url,
  payload,
}: {
  url: string;
  payload?: Record<string, string>;
}) => {
  try {
    // Fetch the token
    const token = await GetAnyToken();
    const host = await GetHost();

    if (!token) {
      throw new Error("No access token found");
    }

    // Prepare the payload
    const existingObj = {
      ...payload,
    };
    // Make the API request
    const result = await axios.post(ApiBaseUrl + url, existingObj, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
        domain: host,
      },
    });

    // Return the data
    return {
      data: result?.data?.data?.results,
      Loading: false,
    };
  } catch (error) {
    const errors = error as AxiosError<{ message?: string; detail?: string }>;
    return {
      data: errors?.response?.data,
      Loading: false,
    };
  }
};

export default ServerGetDataByID;
