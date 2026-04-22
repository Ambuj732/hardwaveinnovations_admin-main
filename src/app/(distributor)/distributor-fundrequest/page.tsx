"use client";
import React from "react";
import withDistributorContent from "../_DistComponents/distributorlayouts/withDistributorContent";
import FundrequestTable from "./FundrequestTable";
import { DistributorContext } from "@/context/DistributorContext";
import DistributorMaincontent from "../_DistComponents/distributorlayouts/MainPage.tsx/DistributorMaincontent";
import DistributorPageHeader from "../_DistComponents/distributorlayouts/MainPage.tsx/DistributorPageHeader";

const EnhancedDownlineTable = withDistributorContent(
  FundrequestTable,
  "admin_hub/retailers/fund-request/"
);

const FundrequestPage = () => {
  const { setSelectedFundTransaction, setAddFundToggle } = DistributorContext();

  return (
    <>
      {" "}
      <DistributorMaincontent>
        <DistributorPageHeader
          largeTitle="Fund Request"
          smallTitle={["distributor", "Fund Request"]}
        >
          <div className="">
            <a
              type="button"
              onClick={() => {
                // router.push("/distributor-downline/create_distributor");
                setSelectedFundTransaction(0);
                setAddFundToggle(true);
              }}
              className="btn-red !min-h-5 text-font13"
            >
              Add Fund Request
            </a>
          </div>
        </DistributorPageHeader>
        <EnhancedDownlineTable />
      </DistributorMaincontent>
    </>
  );
};

export default FundrequestPage;
