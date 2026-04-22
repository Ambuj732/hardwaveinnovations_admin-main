"use client";
import { handelToggle } from "@/apis/extraApis/HandelToggleApi";
import MainLoader from "@/component/global/MainLoader";
import useAdminGetData from "@/hooks/AdminHooks/useAdminGetData";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import DeleteModel from "../../_AdminComponent/DeleteModel";
import ServiceBox from "./ServiceBox";
import ServicesHeader from "./ServicesHeader";

const Page = () => {
  const router = useRouter();
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [deletServiceModal, setDeleteServiceModal] = useState<boolean>(false);
  const [refresh, setRefresh] = useState<string>("");

  const {
    allData: services,
    setallData,
    loading,
  } = useAdminGetData({
    URL: "admin_web/service/",
  });

  const handleVisibilityToggle = async (id: number) => {
    const response = await handelToggle({
      id: String(id),
      url: "admin_web/service/",
      idKey: "service_id",
    });

    if (response?.st === true) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      setallData((prevData: any) =>
        prevData.map((item: { service_id: number; is_deactive: boolean }) =>
          item.service_id === id
            ? { ...item, is_deactive: !item.is_deactive }
            : item
        )
      );
      toast.success(response?.msg || "");
    } else {
      toast.error(`${response?.msg}`);
    }
  };

  const handleRefresh = () => {
    setRefresh(new Date().toString());
  };

  if (loading) {
    return <MainLoader />;
  }

  return (
    <>
      {deletServiceModal && (
        <DeleteModel
          setModel={setDeleteServiceModal}
          model={deletServiceModal}
          id={deleteId || 0}
          deleteUrl="admin_web/service/"
          idKey="service_id"
          onSuccess={handleRefresh}
        />
      )}
      <div className="w-full h-full">
        <ServicesHeader Onclick={() => router.push("/admin-web/services/0")} />
        <div className="overflow-auto h-[calc(100%-59px)] shadow-inner horizontal-scroll relative">
          <div className="w-full p-3">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-x-4">
              {services.map(
                (service: {
                  service_id: number;
                  is_deactive: boolean;
                  service_image: {
                    service_images: string;
                    home_page_image: string;
                  };
                  service_title: string;
                  service_sub_title: string;
                  service_description: string;
                  group_name: string;
                }) => (
                  <ServiceBox
                    key={service.service_id}
                    service_id={service.service_id}
                    img={service.service_image.service_images}
                    icon={service.service_image.home_page_image}
                    MainTitle={service.service_title}
                    SubTitle={service.service_sub_title}
                    description={service.service_description}
                    label={service.service_title}
                    handleVisibilityToggle={handleVisibilityToggle}
                    setDeleteId={setDeleteId}
                    setDeleteServiceModal={setDeleteServiceModal}
                    is_deactive={service.is_deactive}
                  />
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Page;
