"use server";
import axios, { AxiosError } from "axios";
import { cookies } from "next/headers";
import { GetHost } from "../extraApis/GetAnyToken";
import { ApiBaseUrl } from "@/lib/Base_url/APi";

export async function handleSessionBypass(formData: FormData, url: string) {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken");
  const user_id = cookieStore.get("user_id");
  const host = await GetHost();

  try {
    const result = await axios.post(ApiBaseUrl + url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${accessToken?.value}`,
        domain: host,
      },
    });
    if (result.data.status === "success") {
      const oneDayFromNow = new Date(Date.now() + 86400000);
      if (result?.data?.data?.user_role === "DISTRIBUTOR") {
        cookieStore.set("isDistributorLoginVerifed", `true`, {
          expires: oneDayFromNow,
        });
        cookieStore.set("isAdminLoginVerifed", `false`, {
          expires: oneDayFromNow,
        });
        cookieStore.set("reUseAccessToken", `${accessToken?.value}`);
        // cookies().delete("accessToken");
      }
      if (result?.data?.data?.user_role === "RETAILER") {
        cookieStore.set("isRetailerLoginVerifed", `true`, {
          expires: oneDayFromNow,
        });
        cookieStore.set("isAdminLoginVerifed", `false`, {
          expires: oneDayFromNow,
        });
        cookieStore.set("reUseAccessToken", `${accessToken?.value}`);
        // cookies().delete("accessToken");
      }
      cookieStore.set("user_id", `${result?.data?.data?.user_id}`);
      cookieStore.set("reuseUserId", `${user_id?.value}`);
      cookieStore.set("accessToken", `${result?.data?.data?.token}`, {
        expires: oneDayFromNow,
      });

      return result.data;
    }
  } catch (error) {
    const errors = error as AxiosError<{
      message?: string;
      detail?: string;
      status?: string;
    }>;
    if (errors?.response?.data)
      if (errors?.response?.data?.status === "fail") {
        return { st: "fail", msg: errors?.response?.data?.message };
      }
    return { st: false, msg: errors?.response?.data?.message };
  }
}
