"use server";
import { cookies, headers } from "next/headers";

export async function GetAnyToken() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken");
  const byPassToken = cookieStore.get("adminBybassToken");

  return accessToken?.value ? accessToken.value : byPassToken?.value;
}

export async function GetHost() {
  const headersList = await headers();
  const host = headersList.get("host");

  return host;
}