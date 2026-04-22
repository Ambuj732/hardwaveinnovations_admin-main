import Copyright from "@/component/Copyright";
import MainLayout from "@/component/global/MainLayout";
import React from "react";
import RetailerHeader from "./_components/hearder_components/RetailerHeader";
import RetailerNavbar from "./_components/navbar_components/RetailerNavbar";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <section className="h-dvh w-full">
        <RetailerHeader />
        <RetailerNavbar />
        <MainLayout>{children}</MainLayout>
        <Copyright />
      </section>
    </>
  );
};

export default layout;
