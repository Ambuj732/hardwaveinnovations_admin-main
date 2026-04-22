"use client";

import Breadcrumb from "@/component/global/Breadcrumb";
import { useState } from "react";
import withAdminContent from "../../_AdminComponent/adminLayout/withAdminContent";
import DeleteModel from "../../_AdminComponent/DeleteModel";
import BannerModal from "./BannerModal";
import BannerTable from "./BannerTable";

type BannerClient = {
  srNo: string;
  image: string;
  title: string;
  bannerType: string;
  description: string;
  status: string;
  toggle: string;
  action: string;
  date?: string;
  email?: string;
  mobile_no?: string;
};

const EnhancedBannerTable = withAdminContent(BannerTable, "admin_web/banner/");

const Page = () => {
  const [deleteModel, setDeleteModel] = useState(false);
  const [bannerModal, setBannerModal] = useState(false);
  const [bannerItem, setBannerItem] = useState<{
    banner_id: string;
    banner_image: string;
    banner_title: string;
    banner_type: string;
    banner_description: string;
    banner_status: string;
    custom_index: number;
    is_deactive: boolean;
  } | null>(null);
  const [refresh, setRefresh] = useState<string>("");

  const handleRefresh = () => {
    setRefresh(new Date().toString());
  };

  return (
    <div className="w-full h-full">
      {deleteModel && (
        <DeleteModel
          id={Number(bannerItem?.banner_id) || 0}
          deleteUrl="admin_web/banner/"
          idKey="banner_id"
          setModel={setDeleteModel}
          model={deleteModel}
          onSuccess={handleRefresh}
        />
      )}
      {bannerModal && (
        <BannerModal
          setBannerModel={setBannerModal}
          bannerModel={bannerModal}
          bannerId={Number(bannerItem?.banner_id) || 0}
          bannerItem={bannerItem || undefined}
          setBannerItem={setBannerItem}
          onSuccess={handleRefresh}
        />
      )}
      <Breadcrumb
        firstLink="Web"
        mainLink="Banner"
        title="banner"
        CreateModel={() => {
          setBannerItem({
            banner_id: "",
            banner_image: "",
            banner_title: "",
            banner_type: "",
            banner_description: "",
            banner_status: "",
            custom_index: 0,
            is_deactive: false,
          });
          setBannerModal(true);
        }}
        createBtn={true}
        createBtnTitle="create"
      />
      <EnhancedBannerTable
        key={refresh}
        setBannerItem={
          setBannerItem as unknown as React.Dispatch<
            React.SetStateAction<{
              banner_id: string;
              banner_image: string;
              banner_title: string;
              banner_type: string;
              banner_description: string;
              banner_status: string;
              custom_index: number;
              is_deactive: boolean;
            } | null>
          >
        }
        setDeleteModal={setDeleteModel}
        setBannerModal={setBannerModal}
        deleteModel={deleteModel}
      />
    </div>
  );
};

export default Page;
