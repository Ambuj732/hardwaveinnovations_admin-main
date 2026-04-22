import { clsx, type ClassValue } from "clsx";
import React, { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function isObjectEmpty(obj: unknown): boolean {
  if (typeof obj !== "object" || obj === null) {
    return true;
  }

  if (Array.isArray(obj)) {
    return obj.length === 0;
  }

  return Object.keys(obj).length === 0;
}

export const EmptyDataCheck = (
  value: string | number | boolean | null | undefined | unknown
): ReactNode => {
  return value !== null && value !== undefined && value !== "" ? (
    <>{value}</>
  ) : (
    <span className="-tracking-[0.2em]">--</span>
  );
};

export const ToFixedTwo = (value?: string | number) => {
  return value ? Number(value).toFixed(2) : "0";
};

export const ToUpperCase = (value?: string) => {
  return value ? value.toUpperCase() : "";
};
