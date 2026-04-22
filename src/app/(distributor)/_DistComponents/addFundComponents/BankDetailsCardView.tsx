import { EmptyDataCheck } from "@/lib/utils";
import React from "react";

const DataShow = ({ label, value }: { label: string; value: string }) => {
  return (
    <div className="flex justify-between items-center">
      <h1 className="font-medium text-font14">{label}</h1>
      <p className="text-font14">{value}</p>
    </div>
  );
};

interface BankDetailsCardViewProps {
  Data:
    | {
        bank_name: string;
        account_number: string;
        account_type: string;
        branch_name: string;
        ifsc_code: string;
      }
    | undefined;
}

const BankDetailsCardView = ({ Data }: BankDetailsCardViewProps) => {
  return (
    <div className="border border-grayBorder rounded-md p-3 shadow-md -mt-2">
      <h1 className="mb-2 font-medium underline">
        Selected Deposit Bank Details
      </h1>
      <DataShow
        label="Bank Name"
        value={(EmptyDataCheck(String(Data?.bank_name)) as string) || ""}
        // value={EmptyDataCheck(Data?.bank_name)?.toString() || ""}
      />
      <DataShow
        label="Account Number"
        value={(EmptyDataCheck(String(Data?.account_number)) as string) || ""}
      />
      <DataShow
        label="Account Type"
        value={(EmptyDataCheck(String(Data?.account_type)) as string) || ""}
      />
      <DataShow
        label="Branch Name"
        value={(EmptyDataCheck(String(Data?.branch_name)) as string) || ""}
      />
      <DataShow
        label="IFSC Code"
        value={(EmptyDataCheck(String(Data?.ifsc_code)) as string) || ""}
      />
    </div>
  );
};

export default BankDetailsCardView;
