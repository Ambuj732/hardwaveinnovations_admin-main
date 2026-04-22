"use client";
import React, { useState } from "react";
import withDistributorContent from "../_DistComponents/distributorlayouts/withDistributorContent";
import BalanceRequestTable from "./BalanceRequestTable";
import BalanceRejectModal from "./BalanceRejectModal";
import BalanceApproved from "./BalanceApproved";
import DistributorMaincontent from "../_DistComponents/distributorlayouts/MainPage.tsx/DistributorMaincontent";
import DistributorPageHeader from "../_DistComponents/distributorlayouts/MainPage.tsx/DistributorPageHeader";

const EnhancedBalanceRequestTable = withDistributorContent(
  BalanceRequestTable,
  "admin_hub/balance-req/transaction/"
);

const BalanceRequestPage = () => {
  const [rejectModal, setRejectModal] = useState(false);
  const [selectedData, setSelectedData] = useState({});
  const [acceptModal, setAcceptModal] = useState(false);

  return (
    <>
      {rejectModal && (
        <BalanceRejectModal
          modal={rejectModal}
          setModal={setRejectModal}
          selectedData={selectedData}
        />
      )}
      {acceptModal && (
        <BalanceApproved
          modal={acceptModal}
          setModal={setAcceptModal}
          selectedData={selectedData}
        />
      )}
      <DistributorMaincontent>
        <DistributorPageHeader
          largeTitle="Balance Request"
          smallTitle={["distributor", "Balance Request"]}
        ></DistributorPageHeader>
        <EnhancedBalanceRequestTable
          setRejectModal={setRejectModal}
          setSelectedData={setSelectedData}
          setAcceptModal={setAcceptModal}
        />
      </DistributorMaincontent>
    </>
  );
};

export default BalanceRequestPage;
