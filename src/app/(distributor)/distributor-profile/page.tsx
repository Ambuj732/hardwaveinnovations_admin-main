"use client";
import React from "react";

import DistributorProfileComponent from "./DistributorProfileComponent";
import DistributorMaincontent from "../_DistComponents/distributorlayouts/MainPage.tsx/DistributorMaincontent";
import DistributorPageHeader from "../_DistComponents/distributorlayouts/MainPage.tsx/DistributorPageHeader";

const DistributorProfilePage = () => {
  return (
    <>
      <DistributorMaincontent>
        <DistributorPageHeader
          largeTitle="Profile Overview"
          smallTitle={["Distributor/ Profile Overview", "Profile View"]}
        ></DistributorPageHeader>
        <div className="h-[calc(100%-60px)]">
          <DistributorProfileComponent />
        </div>
      </DistributorMaincontent>
    </>
  );
};

export default DistributorProfilePage;
