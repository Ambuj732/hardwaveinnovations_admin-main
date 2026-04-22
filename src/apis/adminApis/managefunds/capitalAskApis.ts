"use server";
import axios, { AxiosError } from "axios";
import { GetAnyToken, GetHost } from "@/apis/extraApis/GetAnyToken";
import { ApiBaseUrl } from "@/lib/Base_url/APi";

export const handleFundRequestDeleteServiceForm = async (data: FormData) => {
    const token = await GetAnyToken();
    const host = await GetHost();
    try {
        const response = await axios?.delete(
            `${ApiBaseUrl + "admin_hub/retailers/fund-request/"}`,
            {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                    domain: host,
                },
                data,
            }
        );
        return response?.data;
    } catch (error) {
        const errors = error as AxiosError<{ message?: string; detail?: string }>;
        return errors?.response?.data;
    }
};
