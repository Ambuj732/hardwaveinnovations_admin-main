"use client";
import { DistributorContext } from "@/context/DistributorContext";

import TopUpTable from "./TopUpTable";
import withDistributorContent from "../_DistComponents/distributorlayouts/withDistributorContent";
import DistributorMaincontent from "../_DistComponents/distributorlayouts/MainPage.tsx/DistributorMaincontent";
import DistributorPageHeader from "../_DistComponents/distributorlayouts/MainPage.tsx/DistributorPageHeader";

const EnhancedTopUpTable = withDistributorContent(
  TopUpTable,
  "admin_hub/top-up/transaction/"
);

const TopUpPage = () => {
  const { setTopUpModal } = DistributorContext();

  return (
    <>
      <DistributorMaincontent>
        <DistributorPageHeader
          largeTitle="Top Up"
          smallTitle={["distributor", "Top Up"]}
        >
          <div className="">
            <a
              type="button"
              onClick={() => {
                setTopUpModal(true);
              }}
              className="btn-red !min-h-5 text-font13"
            >
              top up
            </a>
          </div>
        </DistributorPageHeader>
        <EnhancedTopUpTable />
      </DistributorMaincontent>
    </>
  );
};

export default TopUpPage;
