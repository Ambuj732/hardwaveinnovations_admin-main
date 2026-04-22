"use server";
import axios, { AxiosError } from "axios";
import { GetAnyToken, GetHost } from "../extraApis/GetAnyToken";
import { ApiBaseUrl } from "@/lib/Base_url/APi";

export const handleOtherChargeModel = async (data: FormData) => {
    const token = await GetAnyToken();
    const host = await GetHost();
    try {
        const response = await axios.put(
            `${ApiBaseUrl + "admin_hub/other/charges/wallet/"}`,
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
        const axiosError = error as AxiosError<{
            message?: string;
            detail?: string;
        }>;
        if (axiosError?.response?.data) {
            return axiosError?.response?.data;
        }
    }
};
