"use client";
import { createContext, useContext, useMemo, useState } from "react";

type AdminContextType = {
  adminWalletChange: string;
  setAdminWalletChange: React.Dispatch<React.SetStateAction<string>>;
  refreshAdminPage: string;
  setRefreshAdminPage: React.Dispatch<React.SetStateAction<string>>;
  ApproveRejectMethod: string;
  setApproveRejectMethod: React.Dispatch<React.SetStateAction<string>>;
  ApproveRejectToggle: boolean;
  setApproveRejectToggle: React.Dispatch<React.SetStateAction<boolean>>;
  AddFundToggle: boolean;
  setAddFundToggle: React.Dispatch<React.SetStateAction<boolean>>;
  SelectedFundTransaction: number;
  setSelectedFundTransaction: React.Dispatch<React.SetStateAction<number>>;
  SelectedIdForDelete: number;
  setSelectedIdForDelete: React.Dispatch<React.SetStateAction<number>>;
  addFundModal: boolean;
  setAddFundModal: React.Dispatch<React.SetStateAction<boolean>>;
  DeleteLoading: boolean;
  setDeleteLoading: React.Dispatch<React.SetStateAction<boolean>>;
  ApproveRejectPayload: {
    fr_id: string;
    request_status: string;
    reason: string;
  };
  setApproveRejectPayload: React.Dispatch<
    React.SetStateAction<{
      fr_id: string;
      request_status: string;
      reason: string;
    }>
  >;
};

const AdminValueContext = createContext<AdminContextType>(
  {} as AdminContextType
);

export function AdminContext() {
  return useContext(AdminValueContext);
}

export default function AdminContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [adminWalletChange, setAdminWalletChange] = useState("");
  const [refreshAdminPage, setRefreshAdminPage] = useState<string>("");
  const [ApproveRejectMethod, setApproveRejectMethod] = useState("");
  const [ApproveRejectToggle, setApproveRejectToggle] = useState(false);
  const [AddFundToggle, setAddFundToggle] = useState(false);
  const [SelectedFundTransaction, setSelectedFundTransaction] = useState(0);
  const [addFundModal, setAddFundModal] = useState(false);
  const [SelectedIdForDelete, setSelectedIdForDelete] = useState(0);
  const [DeleteLoading, setDeleteLoading] = useState(false);

  const [ApproveRejectPayload, setApproveRejectPayload] = useState<{
    fr_id: string;
    request_status: string;
    reason: string;
  }>({
    fr_id: "",
    request_status: "",
    reason: "",
  });

  const value = useMemo(
    () => ({
      adminWalletChange,
      setAdminWalletChange,
      refreshAdminPage,
      setRefreshAdminPage,
      ApproveRejectPayload,
      setApproveRejectPayload,
      ApproveRejectMethod,
      setApproveRejectMethod,
      ApproveRejectToggle,
      setApproveRejectToggle,
      AddFundToggle,
      setAddFundToggle,
      SelectedFundTransaction,
      setSelectedFundTransaction,
      addFundModal,
      setAddFundModal,
      SelectedIdForDelete,
      setSelectedIdForDelete,
      DeleteLoading,
      setDeleteLoading,
    }),
    [
      adminWalletChange,
      refreshAdminPage,
      ApproveRejectPayload,
      ApproveRejectMethod,
      ApproveRejectToggle,
      AddFundToggle,
      SelectedFundTransaction,
      addFundModal,
      SelectedIdForDelete,
      DeleteLoading,
    ]
  );

  return (
    <AdminValueContext.Provider value={value}>
      {children}
    </AdminValueContext.Provider>
  );
}
