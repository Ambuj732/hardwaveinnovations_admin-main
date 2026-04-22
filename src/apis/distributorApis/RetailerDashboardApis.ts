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
    const errors = error as AxiosError<{ message?: string; detail?: string }>;

    return {
      st: false,
      msg: errors?.response?.data?.message || errors?.response?.data?.detail,
    };
  }
}

export async function getDashboarddata() {
  const token = await GetAnyToken();
  const host = await GetHost();

  const formData = new FormData();
  formData.append("is_app", "");

  try {
    const result = await axios.post(
      ApiBaseUrl + "admin_hub/retailer/dashboard/",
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
      return { st: true, msg: result.data.message, data: result.data };
    } else {
      return { st: false, msg: `${result.data.message}` };
    }
  } catch (error) {
    const errors = error as AxiosError<{ message?: string; detail?: string }>;

    return {
      st: false,
      msg: errors?.response?.data?.message || errors?.response?.data?.detail,
    };
  }
}

export async function getDistributorDashboarddata() {
  const token = await GetAnyToken();
  const host = await GetHost();

  const formData = new FormData();
  formData.append("is_app", "");

  try {
    const result = await axios.post(
      ApiBaseUrl + "admin_hub/distributor/dashboard/",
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
      return { st: true, msg: result.data.message, data: result.data };
    } else {
      return { st: false, msg: `${result.data.message}` };
    }
  } catch (error) {
    const errors = error as AxiosError<{ message?: string; detail?: string }>;

    return {
      st: false,
      msg: errors?.response?.data?.message || errors?.response?.data?.detail,
    };
  }
}

export async function handleBalanceRequest(data: FormData) {
  const token = await GetAnyToken();
  const host = await GetHost();

  try {
    const result = await axios.post(
      ApiBaseUrl + "admin_hub/balance-req/transaction/",
      data,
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
    const errors = error as AxiosError<{ message?: string; detail?: string }>;

    return errors?.response?.data;
  }
}
