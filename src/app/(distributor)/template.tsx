"use client";
import { DistributorContext } from "@/context/DistributorContext";
import { useEffect } from "react";
import toast from "react-hot-toast";
import DistributorHeader from "./_DistComponents/hearder_components/DistributorHeader";
import DistributorMenu from "./_DistComponents/distributormenuBar/DistributorMenu";
import AddFundModal from "./_DistComponents/addFundComponents/AddFundModal";
import TopUpModal from "./_DistComponents/TopUpModal";
// import AddFundModal from "./_DistComponents/AddFundModal";
// import DistributorHeader from "./_DistComponents/hearder_components/DistributorHeader";
// import TopUpModal from "./_DistComponents/TopUpModal";

// --------------------------------------------------------------------------//

// responsibity of this template:

// 1.providing layout to downline module
// 2.close the toast from login page

// --------------------------------------------------------------------------//

const DistributorTemplate = ({ children }: { children: React.ReactNode }) => {
  const {
    AddFundToggle,
    setAddFundToggle,
    setSelectedFundTransaction,
    topUpModal,
    setTopUpModal,
  } = DistributorContext();

  useEffect(() => {
    toast.dismiss();
  }, []);

  return (
    <>
      {AddFundToggle && (
        <AddFundModal
          toggle={AddFundToggle}
          setToggle={() => {
            setAddFundToggle(!AddFundToggle);
            setSelectedFundTransaction(0);
          }}
        />
      )}
      {topUpModal && (
        <TopUpModal topUpModal={topUpModal} setTopUpModal={setTopUpModal} />
      )}

      <div className="h-dvh fixed w-full">
        <DistributorHeader />
        <DistributorMenu />
        <div className="h-[calc(100%-118px)] lg:h-[calc(100%-138px)] w-screen overflow-hidden relative">
          <div
            className={`h-full overflow-y-auto horizontal-scroll w-full relative p-3 lg:px-5`}
          >
            {children}
          </div>
        </div>
        <div className="hidden bg-white h-[30px] lg:flex justify-start items-center p-2 border-t border-grayBorder overflow-hidden">
          <p className="text-[10px] lg:text-font12 whitespace-nowrap">
            © Copyright Hardwave Innovations Private Limited All Rights
            Reserved.
          </p>
        </div>
      </div>
    </>
  );
};

export default DistributorTemplate;
