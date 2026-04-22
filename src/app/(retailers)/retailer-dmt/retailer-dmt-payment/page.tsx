"use client";
import { useState } from "react";
import RetailersBreadcrumb from "../../_components/global_components/RetailersBreadcrumb";
import DmtAKycModal from "../_DmtComponents/DmtAKycModal";
import KycSuccessModal from "../_DmtComponents/KycSuccessModal";
import PaymentTable from "./PaymentTable";
import VerifiedCards from "./VerifiedCards";
import AddBenificiaryModal from "./_paymentModals/AddBenificiaryModal";
import AmountModal from "./_paymentModals/AmountModal";
import VerifyDmtOtp from "./_paymentModals/VerifyDmtOtp";

const Page = () => {
  const [loading] = useState(false);
  const [kycMdl, setKycMdl] = useState(false);
  const [successMdl, setSuccessMdl] = useState(false);
  const [beneficiaryMdl, setBeneficiaryMdl] = useState(false);
  const [amountModal, setAmountModal] = useState(false);
  const [dmtOtpModal, setDmtOtpModal] = useState(false);

  return (
    <div className="w-full h-full">
      <DmtAKycModal setKycModal={setKycMdl} kycModal={kycMdl} />
      <KycSuccessModal
        successModal={successMdl}
        setSuccessModal={setSuccessMdl}
      />
      <AddBenificiaryModal
        setBeneficiary={setBeneficiaryMdl}
        beneficiary={beneficiaryMdl}
      />
      <AmountModal setAmtModal={setAmountModal} amtModal={amountModal} />
      <VerifyDmtOtp setDmtOtp={setDmtOtpModal} dmtOtp={dmtOtpModal} />
      <RetailersBreadcrumb
        firstLink="Retailer/"
        mainLink="Domestic money transfer"
        title="Domestic money transfer (DMT)"
        change={true}
      />
      <div className="w-full h-full overflow-auto md:overflow-hidden">
        <div className="w-full border-b border-lineColor px-3 py-2">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-2">
            <VerifiedCards OnKyc={() => setKycMdl(!kycMdl)} />
          </div>
        </div>
        <PaymentTable
          loading={loading}
          OnBeneficiary={() => setBeneficiaryMdl(!beneficiaryMdl)}
        />
      </div>
    </div>
  );
};

export default Page;
