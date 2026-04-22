"use server";
import { handelGetRandomstuff } from "@/apis/adminApis/web/RandomstuffApis";
import ClientRandomStuffPage from "./ClientRandomStuffPage";

async function RandomStuffPage() {
  const fetchRandomstuff = await handelGetRandomstuff();
  return <ClientRandomStuffPage getData={fetchRandomstuff} />;
}

export default RandomStuffPage;
