"use client";

import DistributorContextProvider from "@/context/DistributorContext";

function DistributorLayout({ children }: { children: React.ReactNode }) {
  return <DistributorContextProvider>{children}</DistributorContextProvider>;
}

export default DistributorLayout;
