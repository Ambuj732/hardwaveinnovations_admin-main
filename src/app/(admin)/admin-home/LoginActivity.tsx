"use client";
import { getDashboardLogindata } from "@/apis/authApis/DashboardApis";
import MainLoader from "@/component/global/MainLoader";
import nodata from "@/img/no-record.svg";
import moment from "moment";
import Image from "next/image";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
const LoginActivity = () => {
  const [loginActivityData, setLoginActivityData] = useState([]);
  const [loading, setLoading] = useState(false);

  const getLoginActivityData = async () => {
    setLoading(true);
    const res = await getDashboardLogindata();

    if (res?.st) {
      setLoginActivityData(res?.data?.results);
      setLoading(false);
    } else {
      toast.error(res?.msg);
      setLoading(false);
    }
  };

  useEffect(() => {
    getLoginActivityData();
  }, []);

  return (
    <div className="border border-lineColor mb-3 w-full shadow-lg relative">
      <div className="">
        <div className="w-full border-b border-lineColor py-2 px-3">
          <h5 className=" text-textColor text-font16 font-semibold capitalize">
            Login Activates
          </h5>
        </div>
        <div className="h-[270px] px-2 py-2 overflow-hidden">
          <div className=" w-full border border-lineColor h-full overflow-auto horizontal-scroll">
            <div className="w-full h-full relative">
              {loading ? (
                <>
                  <MainLoader />
                </>
              ) : (
                <>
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
                              className="border-b  border-lineColor px-3 py-1 w-full"
                              key={index}
                            >
                              <p className="text-redColor text-font14 font-medium capitalize mb-1">
                                Logged In IP :&nbsp;{el.ip_address ?? "-"}
                              </p>
                              <p className="text-textColor text-font13 font-normal capitalize">
                                Login Time :&nbsp;
                                {moment(el?.created_at).format(
                                  "DD-MM-YYYY hh:mm A"
                                )}
                              </p>
                            </div>
                          );
                        }
                      )
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Image
                        unoptimized={true}
                        src={nodata}
                        width={0}
                        height={0}
                        alt=""
                        className="xl:max-w-[150px] max-w-[150px] w-full"
                      />
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginActivity;
