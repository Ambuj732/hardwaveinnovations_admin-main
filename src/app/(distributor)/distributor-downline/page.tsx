"use client";
import React, { useState } from "react";
import withDistributorContent from "../_DistComponents/distributorlayouts/withDistributorContent";
import DownlineTable from "./DownlineTable";
import { useRouter } from "next/navigation";
import TopUpModal from "../_DistComponents/TopUpModal";
import DistributorMaincontent from "../_DistComponents/distributorlayouts/MainPage.tsx/DistributorMaincontent";
import DistributorPageHeader from "../_DistComponents/distributorlayouts/MainPage.tsx/DistributorPageHeader";

const EnhancedDownlineTable = withDistributorContent(
  DownlineTable,
  "admin_hub/users/user/"
);
const DownlinePage = () => {
  const router = useRouter();

  const [topUpModal, setTopUpModal] = useState<boolean>(false);
  const [topUpUSer, setTopUpUSer] = useState({});

  return (
    <>
      <TopUpModal
        topUpModal={topUpModal}
        setTopUpModal={setTopUpModal}
        // topUpUSer={
        //   (topUpUSer as {
        //     user: { id: string; name: string; unique_id: string };
        //   }) || {}
        // }
      />
      <DistributorMaincontent>
        <DistributorPageHeader
          largeTitle="Downline"
          smallTitle={["Distributor", "Downline List"]}
        >
          <div className="">
            <a
              type="button"
              onClick={() => {
                router.push("/distributor-downline/create_distributor");
              }}
              className="btn-red !min-h-5"
            >
              Create Downline
            </a>
          </div>
        </DistributorPageHeader>
        <EnhancedDownlineTable
          setTopUpUSer={setTopUpUSer}
          setTopUpModal={setTopUpModal}
        />
      </DistributorMaincontent>
    </>
  );
};

export default DownlinePage;
