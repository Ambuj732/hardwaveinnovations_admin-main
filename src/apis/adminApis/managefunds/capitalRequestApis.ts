"use server";

import { GetAnyToken, GetHost } from "@/apis/extraApis/GetAnyToken";
import { ApiBaseUrl } from "@/lib/Base_url/APi";
import axios, { AxiosError } from "axios";

export const handleApproveReject = async (data: FormData) => {
    const token = await GetAnyToken();
    const host = await GetHost();

    try {
        const response = await axios.put(
            `${ApiBaseUrl + "admin_hub/retailers/fund-request/"}`,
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
        const errors = error as AxiosError<{
            message?: string;
            detail?: string;
            status?: string;
        }>;
        return errors?.response?.data;
    }
};
