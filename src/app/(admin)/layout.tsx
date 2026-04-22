import Copyright from "@/component/Copyright";
import Header from "@/component/Header";
import MainLayout from "@/component/global/MainLayout";
import React from "react";
import AdminContextProvider from "@/context/AdminContext";
import Navbar from "@/component/NavbarUpdated";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <section className="h-dvh w-full">
        <AdminContextProvider>
          <Header />
          <Navbar />
          <MainLayout>{children}</MainLayout>
          <Copyright />
        </AdminContextProvider>
      </section>
    </>
  );
};

export default layout;
