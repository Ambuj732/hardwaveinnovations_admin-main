"use server";
import { cookies } from "next/headers";
export async function handleBackToAdmin() {
  const cookieStore = await cookies();

  const cookie = cookieStore.get("reUseAccessToken");
  const reuseUserId = cookieStore.get("reuseUserId");
  cookieStore.set("accessToken", `${cookie?.value}`);
  cookieStore.set("user_id", `${reuseUserId?.value}`);
  cookieStore.set("isAdminLoginVerifed", "true");
  cookieStore.delete("reUseAccessToken");
  cookieStore.delete("isDistributorLoginVerifed");
  cookieStore.delete("isRetailerLoginVerifed");
  cookieStore.delete("adminBybassToken");
  cookieStore.delete("reuseUserId");
}

export async function handleBackToRetailer() {
  const cookieStore = await cookies();
  const cookie = cookieStore.get("reUseAccessToken");
  cookieStore.set("accessToken", `${cookie?.value}`);
  cookieStore.set("isRetailerLoginVerifed", "true");
  cookieStore.delete("reUseAccessToken");
  cookieStore.delete("isDistributorLoginVerifed");
  cookieStore.delete("adminBybassToken");
}
