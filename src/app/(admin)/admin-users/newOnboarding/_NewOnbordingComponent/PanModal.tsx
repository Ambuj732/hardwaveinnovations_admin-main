import ModalWrapper from "@/components/modal/ModalWrapper";
import React from "react";

const PanModal = ({
  panmodel,
  setPanmodel,
  panDetails,
}: {
  panmodel: boolean;
  setPanmodel: React.Dispatch<React.SetStateAction<boolean>>;
  panDetails: Record<string, string>;
}) => {
  const panvalue = panDetails?.result as unknown as Record<string, string>;

  return (
    <>
      <ModalWrapper model={panmodel} modeltitle="PAN Details">
        <div className="flex flex-col gap-2 p-3">
          {[
            { label: "Date of Birth", value: panvalue?.dob },
            { label: "Name as PAN", value: panvalue?.fullname },
            {
              label: "Registered Name",
              value: `${panvalue?.first_name} ${panvalue?.middle_name} ${panvalue?.last_name}`,
            },
            {
              label: "Aadhaar Number",
              value: panvalue?.aadhaar_number,
            },
            { label: "PAN Number", value: panvalue?.pan },
            { label: "Gender", value: panvalue?.gender },
            {
              label: "Is Aadhaar Linked",
              value: panvalue?.aadhaar_linked ? "TRUE" : "FALSE",
            },
          ].map(({ label, value }, index) => (
            <div key={index} className="flex justify-start items-center gap-3">
              <h1 className="font-medium min-w-[100px] uppercase">{label}:</h1>
              <p className="text-sm">{value}</p>
            </div>
          ))}
          <button onClick={() => setPanmodel(false)} className="button !m-2">
            Close
          </button>
        </div>
      </ModalWrapper>
    </>
  );
};

export default PanModal;
