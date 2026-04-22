"use server";
import axios, { AxiosError } from "axios";
import { GetAnyToken, GetHost } from "./GetAnyToken";
import { ApiBaseUrl } from "@/lib/Base_url/APi";

export async function handelToggle({
  url,
  id,
  idKey,
  userId,
  extrakey,
  extraValue,
  spId,
}: {
  url: string;
  id: string;
  idKey: string;
  userId?: string;
  extrakey?: string;
  extraValue?: string;
  spId?: string;
}) {
  const token = await GetAnyToken();
  const host = await GetHost();

  const formData = new FormData();
  formData.append(`${idKey}`, id);
  if (userId) {
    formData.append("user_id", userId);
  }
  if (extrakey) {
    formData.append(extrakey, `${extraValue}`);
  }

  if (spId) {
    formData.append("sp_id", String(spId));
  }

  try {
    const result = await axios.put(ApiBaseUrl + `${url}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
        domain: host,
      },
    });
    if (result.data.status === "success") {
      return { st: true, msg: result.data.message };
    }
  } catch (error) {
    const errors = error as AxiosError<{
      message?: string;
      detail?: string;
      status?: string;
    }>;
    if (errors?.response?.data)
      if (errors?.response?.data?.status === "fail") {
        return {
          st: "fail",
          msg:
            errors?.response?.data?.message || errors?.response?.data?.detail,
        };
      }
    return {
      st: false,
      msg: errors?.response?.data?.message || errors?.response?.data?.detail,
    };
  }
}
