import React, { useMemo } from "react";
import { ToFixedTwo } from "@/lib/utils";
import TableAdminRows from "../_AdminComponent/adminLayout/table/TableAdminRows";
import TableBodyWrapperAdmin, { headerAdminProps } from "../_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";

interface rowsProps {
    custom_index: string;
    created_at: string;
    retailer_name: string;
    retailer_pud_unique_id: string;
    sp_name: string;
    transaction_id: string;
    amount: string;
}

interface Props {
    allData: rowsProps[];
    loading: boolean;
}

const reverseTransactionHeader = [
    { label: "sr.no", width: "80px" },
    { label: "date" },
    { label: "Retailer Details" },
    { label: "SP Name" },
    { label: "Transaction ID" },
    { label: "Amount", width: "120px" },
];

const ReversTransactionTable = ({ allData, loading }: Props) => {
    const renderTableRows = useMemo(() => {
        return allData?.map((data) => (
            <tr
                className="!border-b border-border hover:bg-tableHover"
                key={data.custom_index}
            >
                {[
                    data.custom_index,
                    data.created_at,
                    <>
                        <p>{data.retailer_name}</p>
                        <p>{data.retailer_pud_unique_id}</p>
                    </>,
                    data.sp_name,
                    data.transaction_id,
                    <>₹{ToFixedTwo(data.amount)}</>,
                ].map((cell, cellIndex) => (
                    <TableAdminRows
                        key={cellIndex}
                        cell={cell}
                        thIndex={cellIndex}
                        totalHeaders={reverseTransactionHeader.length}
                        action={false}
                    />
                ))}
            </tr>
        ));
    }, [allData]);
    return (
        <>
            <TableBodyWrapperAdmin
                loader={loading}
                dataLength={allData.length}
                hsnHeader={reverseTransactionHeader as headerAdminProps[]}
            >
                {renderTableRows}
            </TableBodyWrapperAdmin>
        </>
    );
};

export default ReversTransactionTable;
