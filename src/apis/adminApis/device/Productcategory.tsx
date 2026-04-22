"use server";

import { GetAnyToken, GetHost } from "@/apis/extraApis/GetAnyToken";
import { ApiBaseUrl } from "@/lib/Base_url/APi";
import axios, { AxiosError } from "axios";

// Function to add a new product category
export async function handleProductCategoryAddModel(formData: FormData) {
  const token = await GetAnyToken();
  const host = await GetHost();

  try {
    const result = await axios.post(
      ApiBaseUrl + "admin_hub/device-category/",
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

// Function to update an existing product category
export async function handleProductCategoryUpdateModel(formData: FormData) {
  const token = await GetAnyToken();
  const host = await GetHost();
  try {
    const result = await axios.put(
      ApiBaseUrl + "admin_hub/device-category/  ",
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

// Function to add a new product to the list
export async function handleProductListAdd(formData: FormData) {
  const token = await GetAnyToken();
  const host = await GetHost();

  try {
    const result = await axios.post(
      ApiBaseUrl + "admin_hub/device-product/",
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
    const errors = error as AxiosError<{ message?: string; detail?: string }>;
    return errors?.response?.data;
  }
}

export async function handleProductListUpdate(formData: FormData) {
  const token = await GetAnyToken();
  const host = await GetHost();

  try {
    const result = await axios.put(
      ApiBaseUrl + "admin_hub/device-product/",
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
    const errors = error as AxiosError<{ message?: string; detail?: string }>;
    return errors?.response?.data;
  }
}
