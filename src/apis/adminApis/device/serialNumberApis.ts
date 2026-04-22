"use server";

import { GetAnyToken, GetHost } from "@/apis/extraApis/GetAnyToken";
import { ApiBaseUrl } from "@/lib/Base_url/APi";
import axios, { AxiosError } from "axios";

export async function handleserialNumberExportModel(formData: FormData) {
    const token = await GetAnyToken();
    const host = await GetHost();

    try {
        const result = await axios.post(
            ApiBaseUrl + "admin_hub/device-serial-number/",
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
