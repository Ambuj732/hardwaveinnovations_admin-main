"use server";
import axios, { AxiosError } from "axios";
import { ApiBaseUrl } from "@/lib/Base_url/APi";
import { GetAnyToken, GetHost } from "../extraApis/GetAnyToken";


export const handleDistributorWalletToWalletTransfer = async (
  data: FormData
) => {
  const token = await GetAnyToken();
const host = await GetHost();

  try {
    const response = await axios.post(
      `${ApiBaseUrl + "admin_hub/wallet/wallet-transaction/"}`,
      // `${RETAILERS_BASE_URL + "admin_hub/wallet/wallet-transaction/"}`,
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
    const axiosError = error as AxiosError;
    return axiosError?.response?.data;
  }
};

export const handelTopupModel = async (data: FormData) => {
  const token = await GetAnyToken();
const host = await GetHost();

  try {
    const response = await axios.post(
      `${ApiBaseUrl + "admin_hub/top-up/transaction/"}`,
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
    const axiosError = error as AxiosError;
    return axiosError?.response?.data;
  }
};
