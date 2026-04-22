"use client";
import useAdminGetDataByID from "@/hooks/AdminHooks/useAdminGetDataByID";
import { useParams } from "next/navigation";
import { useState } from "react";
import BankList from "./BankList";
import KycImages from "./KycImages";
import ApproveRejectPart from "./OverviewComponent/ApproveRejectPart";
import OverviewDetails from "./OverviewComponent/OverviewDetails";
import OverviewHeader from "./OverviewHeader";
import ServiceChargeTable from "./OverviewComponent/ServiceChargeTable";
import withAdminContent from "@/app/(admin)/_AdminComponent/adminLayout/withAdminContent";
import BankTable from "./OverviewComponent/BankTable";
import { ViewChargeModal } from "./OverviewComponent/ViewChargeModal";



const OverviewPage = ({
    partnerDataById,
}: {
    partnerDataById: Record<string, Record<string, string>>;
}) => {
    const [randomStuff, setRandomStuff] = useState("Profile");

    const { partner_id } = useParams();
    const EnhancedServiceChargeTable = withAdminContent(ServiceChargeTable, "admin_hub/users/service-charges/", {
        user_id: `${partner_id}`,
        page_number: "1",
        page_size: "2000",
        sp_id: "",
    });


    const EnhancedBankTable = withAdminContent(
        BankTable,
        "admin_hub/retailer/bank/details/",
        {
            user_id: `${partner_id}`,
            page_number: "1",
            page_size: "10",
            sp_id: "",
        }
    );

    const [chargesModel, setChargesModel] = useState(false);
    const [chargesModelItem, setChargesModelItem] = useState<
        Record<string, string>[]
    >([]);

    const { allData: KycInfoById }: { allData: Record<string, string> | null } =
        useAdminGetDataByID({
            URL: "admin_hub/user/kyc/info/",
            payload: {
                page_number: 1,
                page_size: 10,
                user_id: partner_id as string,
            },
        });

    return (

        <>
            {chargesModel && (
                <ViewChargeModal
                    charges={chargesModelItem}
                    chargesModel={chargesModel}
                    setChargesModel={setChargesModel}
                />
            )}
        
            <div className="w-full h-full">
                <form className="w-full h-full">
                    {/* User Overview Header */}
                    <OverviewHeader
                        randomStuff={randomStuff}
                        setRandomStuff={setRandomStuff}
                    />

                    {/* Profile */}
                    {randomStuff === "Profile" && (
                        <div className="overflow-auto h-[calc(100%-59px)] shadow-inner horizontal-scroll relative">
                            <div className="grid grid-cols-12 h-full">
                                <div className="col-span-full md:col-span-5 lg:col-span-4 xl:col-span-3">
                                    <div className="h-full w-full border-t md:border-t-0 border-e border-lineColor">
                                        <OverviewDetails partnerDataById={partnerDataById} />
                                    </div>
                                </div>
                                <div className="col-span-full md:col-span-7 lg:col-span-4 xl:col-span-6 h-full">
                                    <div className="h-full w-full  px-3 py-3 ">
                                        <div className="grid xl:grid-cols-2 gap-x-3">
                                            <KycImages KycInfoById={KycInfoById} />
                                            {/* {overArray.map((item, index) => (
                                            <div key={index}>
                                            </div>
                                        ))} */}
                                        </div>
                                    </div>
                                </div>

                                <div className="col-span-full md:col-span-12 lg:col-span-4 xl:col-span-3">
                                    <div className="h-full w-full border-t md:border-t-0 border-s border-lineColor">
                                        <ApproveRejectPart KycInfoById={KycInfoById} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Services & charge */}
                    {randomStuff === "Services & charge" && (
                        <div className="overflow-auto h-[calc(100%-59px)] relative">
                            <div className="grid grid-cols-12 h-full ">
                                <div className="col-span-full md:col-span-5 lg:col-span-4 xl:col-span-3 md:h-full md:overflow-auto">
                                    <div className="h-full overflow-auto horizontal-scroll relative w-full border-t md:border-t-0 md:border-e border-lineColor">
                                        <OverviewDetails partnerDataById={partnerDataById} />
                                    </div>
                                </div>
                                <div className="col-span-full md:col-span-7 lg:col-span-8 xl:col-span-9 md:h-full md:overflow-auto">
                                    {/* <ServiceChargeTable /> */}
                                    <EnhancedServiceChargeTable setChargesModel={setChargesModel} setChargesModelItem={setChargesModelItem} />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Bank List */}
                    {randomStuff === "Bank List" && (
                        <div className="overflow-auto h-[calc(100%-59px)] relative">
                            <div className="grid grid-cols-12 h-full ">
                                <div className="col-span-full md:col-span-5 lg:col-span-4 xl:col-span-3 md:h-full md:overflow-auto">
                                    <div className="h-full overflow-auto horizontal-scroll relative w-full border-t md:border-t-0 md:border-e border-lineColor">
                                        <OverviewDetails partnerDataById={partnerDataById} />
                                    </div>
                                </div>
                                <div className="col-span-full md:col-span-7 lg:col-span-8 xl:col-span-9 md:h-full md:overflow-auto">
                                    {/* <BankList /> */}
                                    <EnhancedBankTable />
                                </div>
                            </div>
                        </div>
                    )}
                </form>
            </div>
        </>
    );
};

export default OverviewPage;
