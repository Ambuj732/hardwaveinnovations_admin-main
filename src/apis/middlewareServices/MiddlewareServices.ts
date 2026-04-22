"use server";
import { ApiBaseUrl } from "@/lib/Base_url/APi";
import { AxiosError } from "axios";
import { cookies, headers } from "next/headers";
export const handleGetUserProfile = async () => {
  const cookieStore = await cookies();
  const cookie = cookieStore.get("accessToken");
  const byPassToken = cookieStore.get("adminBybassToken");
  const headersList = await headers();
  const host = headersList.get("host");

  try {
    const response = await fetch(
      `${ApiBaseUrl + "admin_hub/profile/user-profile/"}`,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${
            cookie?.value ? cookie?.value : byPassToken?.value
          }`,
          domain: host ?? "",
        },
      }
    );
    return await response.json();
  } catch (error) {
    const errors = error as AxiosError<{ message?: string; detail?: string }>;
    return errors?.response?.data;
  }
};

export const handleGetUrlValidation = async () => {
  const cookieStore = await cookies();
  const cookie = cookieStore.get("accessToken");
  const byPassToken = cookieStore.get("adminBybassToken");
  const headersList = await headers();
  const host = headersList.get("host");

  try {
    const response = await fetch(
      `${ApiBaseUrl + "admin_hub/retailer/assign-service-provider/"}`,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${
            cookie?.value ? cookie?.value : byPassToken?.value
          }`,
          domain: host ?? "",
        },
      }
    );
    return await response.json();
  } catch (error) {
    const errors = error as AxiosError<{ message?: string; detail?: string }>;
    return errors?.response?.data;
  }
};
