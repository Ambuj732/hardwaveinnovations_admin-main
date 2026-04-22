"use server";
import { cookies } from "next/headers";
export async function handleBackToAdmin() {
  const cookieStore = await cookies();

  const cookie = cookieStore.get("reUseAccessToken");
  cookieStore.set("accessToken", `${cookie?.value}`);
  cookieStore.set("isAdminLoginVerifed", "true");
  cookieStore.delete("reUseAccessToken");
  cookieStore.delete("isDistributorLoginVerifed");
  cookieStore.delete("isRetailerLoginVerifed");
  cookieStore.delete("adminBybassToken");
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

export async function getCookieByName(name: string) {
  const cookieStore = await cookies();
  const cookieValue = cookieStore.get(name);
  return cookieValue?.value;
}

export async function getToken() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken");

  return accessToken?.value;
}
