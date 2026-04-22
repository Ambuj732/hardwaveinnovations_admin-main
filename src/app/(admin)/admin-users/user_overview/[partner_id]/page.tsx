"use server";
import ServerGetDataByID from "@/apis/adminApis/users/GetUsersViewData";
import React from "react";
import OverViewClientPage from "./OverViewClientPage";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default async function PartnerProfile({ params }: { params: any }) {
  const partner_id = params.partner_id;

  const { data: partnerDataById } = await ServerGetDataByID({
    url: "admin_hub/users/user/",
    payload: {
      request_user_id: partner_id,
    },
  });

  return (
    <>
      <OverViewClientPage partnerDataById={partnerDataById[0]} />
    </>
  );
}