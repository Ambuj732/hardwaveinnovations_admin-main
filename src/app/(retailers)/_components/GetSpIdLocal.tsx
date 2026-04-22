"use client";
import { useLocalStorage } from "usehooks-ts";

const GetSpIdLocal = () => {
  const [spId, setSpId, removeSpId] = useLocalStorage("RetailerSpID", 0);
  return { spId, setSpId, removeSpId };
};

export default GetSpIdLocal;
