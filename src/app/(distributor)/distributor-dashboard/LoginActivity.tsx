"use client";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import moment from "moment";
import { getDashboardLogindata } from "@/apis/distributorApis/RetailerDashboardApis";
import NoData from "../_DistComponents/nodata/NoData";

const LoginActivity = () => {
  const [loginActivityData, setLoginActivityData] = useState([]);

  const getLoginActivityData = async () => {
    const res = await getDashboardLogindata();

    if (res?.st) {
      setLoginActivityData(res?.data?.results);
    } else {
      toast.error(res?.msg);
    }
  };

  useEffect(() => {
    getLoginActivityData();
  }, []);
  return (
    <>
      <div className="h-full overflow-auto border border-grayBorder shadow-lg drop-shadow-lg bg-white p-2 sm:p-4">
        <div className="w-full">
          <div className="sticky top-0 py-2 bg-white">
            <p className="text-base sm:text-lg font-bold">Login Activites</p>
          </div>
          <div className="h-[400px] overflow-auto horizontal-scroll">
            {loginActivityData?.length > 0 ? (
              loginActivityData
                .slice(0, 10)
                ?.map(
                  (
                    el: { created_at: string; ip_address: string },
                    index: number
                  ) => {
                    return (
                      <div
                        className="w-full p-1 flex flex-col gap-1 border-b border-grayBorder"
                        key={index}
                      >
                        <p className="font-semibold text-sm sm:text-base text-redColor">
                          Logged In IP :&nbsp;{el.ip_address ?? "-"}
                        </p>
                        <p className="text-xs sm:text-sm text-textColor">
                          Login Time :&nbsp;
                          {moment(el?.created_at).format("DD-MM-YYYY hh:mm A")}
                        </p>
                      </div>
                    );
                  }
                )
            ) : (
              <div className="h-[400px] flex items-center justify-center">
                <NoData />
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginActivity;
