"use server";
import axios, { AxiosError } from "axios";
import { cookies } from "next/headers";
import { redirect, RedirectType } from "next/navigation";
import { GetAnyToken, GetHost } from "../extraApis/GetAnyToken";
import { ApiBaseUrl } from "@/lib/Base_url/APi";

export async function handleBackToStart() {
  const cookieStore = await cookies();

  cookieStore.getAll().forEach((cookie) => {
    cookieStore.delete(cookie.name);
  });

  redirect("/login", RedirectType.replace);
}

export async function handleClearCookies() {
  const cookieStore = await cookies();

  cookieStore.getAll().forEach((cookie) => {
    cookieStore.delete(cookie.name);
  });
}

export async function handleOtpCancel() {
  const cookieStore = await cookies();
  cookieStore.delete("isAdminOtpVerified"); // Remove the cookie
  cookieStore.delete("contact_no"); // Remove the cookie
  cookieStore.set("isGenerated", `${true}`);
  redirect("/verifynumber", RedirectType.replace); // Redirect to login
}

export async function handleLogin(formData: FormData, url: string) {
  const host = await GetHost();
  try {
    const result = await axios.post(ApiBaseUrl + url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        domain: host,
      },
    });
    if (result?.data?.status === "success") {
      const halfHourFromNow = new Date(Date.now() + 1800000);
      const cookieStore = await cookies();
      if (result?.data?.data?.is_registered) {
        if (result?.data?.data?.is_generated) {
          cookieStore.set("CreateCredentials", `${true}`, {
            expires: halfHourFromNow,
          });
        } else {
          cookieStore.set("isAdminOtpVerified", `${true}`, {
            expires: halfHourFromNow,
          });
        }
      } else {
        cookieStore.set("newPartner", `${true}`);
      }
      return result?.data;
    }
  } catch (err) {
    const error = err as AxiosError<{ message?: string; detail?: string }>;

    return error?.response?.data;
  }
}

export async function handleLoginAccountToken(formData: FormData, url: string) {
  const cookieStore = await cookies();
  const host = await GetHost();
  const accessToken = cookieStore.get("accessToken");

  try {
    const result = await axios.post(ApiBaseUrl + url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${accessToken?.value}`,
        domain: host,
      },
    });
    if (result?.data?.status === "success") {
      const oneDayFromNow = new Date(Date.now() + 86400000); // Add 1 day to the current date
      const allCookies = cookieStore.getAll();

      allCookies.forEach((cookie) => {
        cookieStore.delete(cookie.name);
      });
      if (result?.data?.is_forgot && result?.data?.is_kyc_verification) {
        return { st: "isforgot", msg: result?.data?.message };
      } else {
        // if (!result?.data?.is_kyc_verification) {
        //   (await cookies()).set("isKycVerification", `true`, {
        //     expires: oneDayFromNow,
        //   });
        //   (await cookies()).set(
        //     "accessToken",
        //     `${result?.data?.access_token}`,
        //     {
        //       expires: oneDayFromNow,
        //     }
        //   );
        //   return { st: "iskyc", msg: result?.data?.message };
        // }
        // else {
        if (result?.data?.user_role === "ADMIN") {
          (await cookies()).set("isAdminLoginVerifed", `true`, {
            expires: oneDayFromNow,
          });
        }
        if (result?.data?.user_role === "DISTRIBUTOR") {
          (await cookies()).set("isDistributorLoginVerifed", `true`, {
            expires: oneDayFromNow,
          });
        }
        if (result?.data?.user_role === "RETAILER") {
          (await cookies()).set("isRetailerLoginVerifed", `true`, {
            expires: oneDayFromNow,
          });
        }
      }
      // }
      // if (result?.data?.is_forgot) {
      //   return { st: "isforgot", msg: result?.data?.message };
      // } else {
      //   if (result?.data?.user_role === "ADMIN") {
      //     cookieStore.set("isAdminLoginVerifed", `true`, {
      //       expires: oneDayFromNow,
      //     });
      //   }
      //   if (result?.data?.user_role === "DISTRIBUTOR") {
      //     cookieStore.set("isDistributorLoginVerifed", `true`, {
      //       expires: oneDayFromNow,
      //     });
      //   }
      //   if (result?.data?.user_role === "RETAILER") {
      //     cookieStore.set("isRetailerLoginVerifed", `true`, {
      //       expires: oneDayFromNow,
      //     });
      //   }
      // }
      cookieStore.set("accessToken", `${result?.data?.access_token}`, {
        expires: oneDayFromNow,
      });
      // return { st: true, msg: result?.data?.message, resData: result?.data };
    }
  } catch (error) {
    const errors = error as AxiosError<{ message?: string; detail?: string }>;
    return errors?.response?.data;
  }
}

export async function handleLoginAccount(formData: FormData, url: string) {
  const cookieStore = await cookies();
  const host = await GetHost();
  try {
    const result = await axios.post(ApiBaseUrl + url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        domain: host,
      },
    });
    if (result?.data?.status === "success") {
      const oneDayFromNow = new Date(Date.now() + 86400000); // Add 1 day to the current date
      const allCookies = cookieStore.getAll();
      await allCookies.forEach((cookie) => {
        cookieStore.delete(cookie.name);
      });
      cookieStore.set("user_id", `${result?.data?.user_id}`);
      if (result?.data?.user_role === "ADMIN") {
        cookieStore.set("isAdminLoginVerifed", `true`, {
          expires: oneDayFromNow,
        });
      }
      if (result?.data?.user_role === "DISTRIBUTOR") {
        if (!result?.data?.is_kyc_verify) {
          cookieStore.set("isDistributorKycVerified", `${true}`);
        }
        cookieStore.set("isDistributorLoginVerifed", `true`, {
          expires: oneDayFromNow,
        });
      }
      if (result?.data?.user_role === "RETAILER") {
        if (!result?.data?.is_kyc_verify) {
          cookieStore.set("isRetailerKycVerified", `${true}`);
        }
        cookieStore.set("isRetailerLoginVerifed", `true`, {
          expires: oneDayFromNow,
        });
      }
      cookieStore.set("accessToken", `${result?.data?.access_token}`, {
        expires: oneDayFromNow,
      });
      return result?.data;
    }
  } catch (error) {
    const errors = error as AxiosError<{ message?: string; detail?: string }>;
    return errors?.response?.data;
  }
}

export async function handleResetOtp({
  isForgotPassword,
}: {
  isForgotPassword: boolean;
}) {
  const cookieStore = await cookies();
  const host = await GetHost();

  const number = cookieStore.get("contact_no");

  const formData = new FormData();
  formData?.append("contact_no", `${number?.value}`);
  if (isForgotPassword) {
    formData?.append("method", "forgotpassword");
  }
  try {
    const result = await axios.post(
      ApiBaseUrl + "admin_hub/auth/verify-contact/",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          domain: host,
        },
      }
    );
    if (result?.data?.status === "success") {
      if (result?.data?.data?.is_generated && !result?.data?.data?.is_forgot) {
        // If the contact number is already verified, delete the cookie and return
        // the error message
        cookieStore.delete("isGenerated");
        cookieStore.set("isAdminOtpVerified", `${true}`);
        cookieStore.set("contact_no", `${number?.value}`);

        return {
          st: "isGenerated",
          msg: result?.data?.message,
          resData: result?.data,
        };
      }
      if (result?.data?.data?.is_generated && result?.data?.data?.is_forgot) {
        cookieStore.delete("isGenerated");
        cookieStore.set("isAdminOtpVerified", `${true}`);
        cookieStore.set("contact_no", `${number?.value}`);
        return {
          st: "isForgot",
          msg: result?.data?.message,
          resData: result?.data,
        };
      }
      // If the contact number is valid, set the cookie and return the OTP and the
      // contact number
      cookieStore.delete("isGenerated");
      cookieStore.set("isAdminOtpVerified", `${true}`);
      cookieStore.set("contact_no", `${number?.value}`);
      return result?.data;
    }
  } catch (error) {
    const errors = error as AxiosError<{ message?: string; detail?: string }>;
    return errors?.response?.data;
  }
}

export async function handleOtp(formData: FormData) {
  const cookieStore = await cookies();
  const host = await GetHost();
  try {
    const result = await axios.post(
      ApiBaseUrl + "admin_hub/auth/verify-code/",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          domain: host,
        },
      }
    );
    if (result?.data?.status === "success") {
      const oneDayFromNow = new Date(Date.now() + 1800000); // Add 30 minutes to the current date
      const allCookies = cookieStore.getAll();

      await allCookies.forEach((cookie) => {
        cookieStore.delete(cookie.name);
      });
      cookieStore.set("accessToken", `${result?.data?.data?.token}`, {
        expires: oneDayFromNow,
      });
      cookieStore.set("CreateCredentials", `true`, { expires: oneDayFromNow });

      return result?.data;
    }
  } catch (error) {
    const errors = error as AxiosError<{ message?: string; detail?: string }>;
    return errors?.response?.data;
  }
}

export async function handleContactNumber(formData: FormData) {
  const cookieStore = await cookies();
  const host = await GetHost();
  try {
    const result = await axios.post(
      ApiBaseUrl + "admin_hub/auth/verify-contact/",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          domain: host,
        },
      }
    );

    if (result?.data?.status === "success") {
      if (result?.data?.data?.is_generated && !result?.data?.data?.is_forgot) {
        // If the contact number is already verified, delete the cookie and return
        // the error message
        cookieStore.delete("isGenerated");
        cookieStore.set("isAdminOtpVerified", `${true}`);
        cookieStore.set("contact_no", `${formData?.get("contact_no")}`);

        return {
          st: "isGenerated",
          msg: result?.data?.message,
          resData: result?.data,
        };
      }
      if (result?.data?.data?.is_generated && result?.data?.data?.is_forgot) {
        cookieStore.delete("isGenerated");
        cookieStore.set("isAdminOtpVerified", `${true}`);
        cookieStore.set("contact_no", `${formData?.get("contact_no")}`);
        return {
          st: "isForgot",
          msg: result?.data?.message,
          resData: result?.data,
        };
      }
      // If the contact number is valid, set the cookie and return the OTP and the
      // contact number
      cookieStore.delete("isGenerated");
      cookieStore.set("isAdminOtpVerified", `${true}`);
      cookieStore.set("contact_no", `${formData?.get("contact_no")}`);
      return { st: true, msg: result?.data?.message, resData: result?.data };
    }
  } catch (error) {
    const errors = error as AxiosError<{ message?: string; detail?: string }>;
    return {
      st: false,
      msg: errors?.response?.data?.message,
      resData: errors?.response?.data,
    };
  }
}

export async function handleNewPartner(formData: FormData, url: string) {
  const cookieStore = await cookies();
  const host = await GetHost();
  try {
    const result = await axios.post(ApiBaseUrl + url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        domain: host,
      },
    });
    if (result?.data?.status === "success") {
      cookieStore.delete("newPartner");
      return result?.data;
    }
  } catch (error) {
    const errors = error as AxiosError<{ message?: string; detail?: string }>;
    return errors?.response?.data;
  }
}

export async function handleLoginKyc(formData: FormData, url: string) {
  const token = await GetAnyToken();
  const host = await GetHost();
  try {
    const result = await axios.post(ApiBaseUrl + url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        authorization: `Bearer ${token}`,
        domain: host,
      },
    });
    if (result?.data?.status === "success") {
      const oneDayFromNow = new Date(Date.now() + 86400000); // Add 1 day to the current date
      const allCookies = (await cookies()).getAll();
      await allCookies.forEach(async (cookie) => {
        (await cookies()).delete(cookie.name);
      });
      (await cookies()).set("user_id", `${result?.data?.user_id}`);

      if (result?.data?.data.user_role === "ADMIN") {
        (await cookies()).set("isAdminLoginVerifed", `true`, {
          expires: oneDayFromNow,
        });
      }
      if (result?.data?.data.user_role === "DISTRIBUTOR") {
        if (!result?.data?.is_kyc_verify) {
          (await cookies()).set("isDistributorKycVerified", `${true}`);
        }
        (await cookies()).set("isDistributorLoginVerifed", `true`, {
          expires: oneDayFromNow,
        });
      }
      if (result?.data?.data.user_role === "RETAILER") {
        if (!result?.data?.is_kyc_verify) {
          (await cookies()).set("isRetailerKycVerified", `${true}`);
        } else {
          (await cookies()).set("isRetailerLoginVerifed", `true`, {
            expires: oneDayFromNow,
          });
        }
      }
      (await cookies()).set("accessToken", `${token}`, {
        expires: oneDayFromNow,
      });
      return { st: true, msg: result?.data?.message, resData: result?.data };
    }
  } catch (errors) {
    const error = errors as AxiosError<{
      message?: string;
      detail?: string;
      status?: string;
    }>;
    if (error?.response?.data)
      if (error?.response?.data?.status === "fail") {
        return { st: "fail", msg: error?.response?.data?.message };
      }
    return {
      st: false,
      msg: error?.response?.data?.message || error?.response?.data?.detail,
    };
  }
}
