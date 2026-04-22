"use server";
import { GetAnyToken, GetHost } from "@/apis/extraApis/GetAnyToken";
import { ApiBaseUrl } from "@/lib/Base_url/APi";
import axios, { AxiosError } from "axios";

export async function handelAddPartner(formData: FormData) {
  const token = await GetAnyToken();
  const host = await GetHost();
  try {
    const result = await axios.post(
      ApiBaseUrl + "admin_hub/users/user/",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
          domain: host,
        },
      }
    );
    if (result?.data?.status === "success") {
      return result?.data;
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

export async function handleAproveForm(Data: FormData) {
  const token = await GetAnyToken();
  const host = await GetHost();

  try {
    const result = await axios.put(ApiBaseUrl + "admin_hub/users/user/", Data, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
        domain: host,
      },
    });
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

export const handleBankApproveReject = async (data: FormData) => {
  const token = await GetAnyToken();
  const host = await GetHost();

  try {
    const response = await axios.put(
      `${ApiBaseUrl + "admin_hub/retailer/bank/details/"}`,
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

export const handleMakeRetailerClick = async (data: FormData) => {
  const token = await GetAnyToken();
  const host = await GetHost();

  try {
    const response = await axios.post(
      `${ApiBaseUrl + "admin_hub/users/user/"}`,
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
