import { handleMakeRetailerClick } from "@/apis/adminApis/users/AddusersApis";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AdminContext } from "@/context/AdminContext";
import useAdminGetData from "@/hooks/AdminHooks/useAdminGetData";
import { useRouter } from "next/navigation";
import React, { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { BsThreeDotsVertical } from "react-icons/bs";
import { RxCross2 } from "react-icons/rx";
import { TiEye } from "react-icons/ti";
import { useLocalStorage } from "usehooks-ts";
import AdminStatusComponent from "../_AdminComponent/adminLayout/table/AdminStatusComponent";
import TableAdminRows from "../_AdminComponent/adminLayout/table/TableAdminRows";
import AdminSorting from "../_AdminComponent/adminLayout/sorting/AdminSorting";
import TableBodyWrapperAdmin, { headerAdminProps } from "../_AdminComponent/adminLayout/table/TableBodyWrapperAdmin";
import AdminPagination from "../_AdminComponent/adminLayout/AdminPagination";
import FilterDropdewn from "../_AdminComponent/adminLayout/sorting/FilterDropdewn";

interface UsersTableProps {
    setTableHeaderSort: React.Dispatch<
        React.SetStateAction<{ totalBalanceSort: string; parentNameSort: string }>
    >;
    tableHeaderSort: { totalBalanceSort: string; parentNameSort: string };
}

interface UsersTableRowProps {
    custom_index: number;
    user: {
        created_at: string;
        name: string;
        unique_id: string;
        parent_name: string;
        parent_unique_id: string;
        user_category: string;
        contact_no: string;
        email: string;
        total_balance: number;
        user_status: string;
        wallets: {
            wallet_name: string;
            balance: number;
        }[];
        id: string;
    };
    sp_id: string;
    user_id: string;
    user_name: string;
    user_unique_id: string;
    user_parent_name: string;
    user_parent_unique_id: string;
    user_user_category: string;
    user_contact_no: string;
    user_email: string;
    user_total_balance: number;
    user_user_status: string;
    user_wallets: {
        wallet_name: string;
        balance: number;
    }[];
}

const filterOption = [
    "ALL USERS",
    "ALL DISTRIBUTORS",
    "SUPER DISTRIBUTOR",
    "MASTER DISTRIBUTOR",
    "DISTRIBUTOR",
    "RETAILER",
];

const UsersTable = ({
    setTableHeaderSort,
    tableHeaderSort,
}: UsersTableProps) => {
    const [statusFilter, { }, removeStatusFilter] = useLocalStorage(
        "status_filter",
        ""
    );
    const [filterItem, setFilteritem] = useState(filterOption[0]);


    const router = useRouter();
    const { setAdminWalletChange } =
        AdminContext();

    const {
        allData,
        loading,
        total_pages,
        current_page,
        total_items,
        setpage_size,
        setSearch,
        setpage_number,
        page_size,
        dataSize,
        filterData,
        setFilterData,
        setDateSelect,
    } = useAdminGetData({
        URL: "admin_hub/users/user/",
        payload: {
            filter_by: filterItem,
            ...(tableHeaderSort.totalBalanceSort && {
                total_balance_sort: tableHeaderSort.totalBalanceSort,
            }),
            ...(tableHeaderSort.parentNameSort && {
                parent_name_sort: tableHeaderSort.parentNameSort,
            }),
            ...(statusFilter && {
                status_filter: statusFilter,
            }),
        },
        refresh: String(tableHeaderSort),
        refreshPage: String(filterItem),
    });

    const partnerHeader = [
        { label: "sr.no", width: "50px" },
        { label: "Date" },
        { label: "user Details" },
        {
            label: "parent Details",
            onClick: () => {
                if (tableHeaderSort.parentNameSort === "") {
                    setTableHeaderSort({
                        ...tableHeaderSort,
                        parentNameSort: "desc",
                        totalBalanceSort: "",
                    });
                } else if (tableHeaderSort.parentNameSort === "desc") {
                    setTableHeaderSort({
                        ...tableHeaderSort,
                        parentNameSort: "asc",
                        totalBalanceSort: "",
                    });
                } else {
                    setTableHeaderSort({
                        ...tableHeaderSort,
                        parentNameSort: "",
                        totalBalanceSort: "",
                    });
                }
            },
        },
        { label: "user Category" },
        { label: "Contact" },
        { label: "Email ID" },
        {
            label: "balance",
            onClick: () => {
                if (tableHeaderSort.totalBalanceSort === "") {
                    setTableHeaderSort({
                        ...tableHeaderSort,
                        totalBalanceSort: "negative",
                        parentNameSort: "",
                    });
                } else if (tableHeaderSort.totalBalanceSort === "negative") {
                    setTableHeaderSort({
                        ...tableHeaderSort,
                        totalBalanceSort: "positive",
                        parentNameSort: "",
                    });
                } else {
                    setTableHeaderSort({
                        ...tableHeaderSort,
                        totalBalanceSort: "",
                        parentNameSort: "",
                    });
                }
            },
        },
        { label: "Status" },
        { label: "action", width: "80px" },
    ];

    const handelMakeRetailer = async (contactNumber: string) => {
        const formData = new FormData();
        formData.append("contact_no", contactNumber);
        formData.append("make_rtl", `${true}`);

        const response = await handleMakeRetailerClick(formData);

        if (response?.status === "success") {
            toast.success(response.message);
            setFilteritem("ALL USERS");
            setAdminWalletChange(new Date().toString());
        } else {
            toast.error(response?.message || response?.detail);
        }
    };

    const UsersRow = useMemo(() => {
        return allData.map((data: UsersTableRowProps, index) => {
            const DataRows = [
                data?.custom_index,
                data?.user?.created_at,
                <>
                    <p>{data?.user?.name}</p>
                    <p>{data?.user?.unique_id}</p>
                </>,
                <>
                    <p>{data?.user?.parent_name}</p>
                    <p>{data?.user?.parent_unique_id}</p>
                </>,
                data?.user?.user_category,
                data?.user?.contact_no,
                data?.user?.email,
                <>
                    <div
                        key={data.sp_id}
                        className="text-[#8b6bff] group relative cursor-pointer"
                    >
                        ₹
                        {data?.user?.total_balance
                            ? data?.user?.total_balance.toFixed(2)
                            : "0.00"}
                        <>
                            {data?.user?.total_balance > 0 && (
                                <>
                                    <div
                                        className={`hidden group-hover:block absolute ${index >= allData.length - 2 && allData.length > 10
                                            ? "bottom-5"
                                            : "top-5"
                                            } right-0 z-[1] bg-white text-textColor drop-shadow-lg rounded-[4px] shadow-lg`}
                                    >
                                        {data?.user?.wallets?.map((wallet, walletIndex: number) => (
                                            <div
                                                key={walletIndex}
                                                className="p-[6px] flex gap-1 datas-center justify-start"
                                            >
                                                <p>{wallet?.wallet_name}: </p>
                                                <p>
                                                    ₹
                                                    {wallet?.balance
                                                        ? Number(wallet?.balance).toFixed(2)
                                                        : "0.00"}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}
                        </>
                    </div>
                </>,
                <AdminStatusComponent
                    status={data?.user?.user_status?.replace(/\s+/g, "").toUpperCase()}
                    key={data.sp_id}
                />,

                <div
                    className="flex justify-center items-center divide-x divide-grayBorder"
                    key={data?.custom_index}
                >
                    <div className="pr-2">
                        <TiEye
                            className="text-font20 cursor-pointer text-redColor"
                            onClick={
                                data?.user?.user_status !== "PENDING"
                                    ? () => {
                                        router.push(
                                            `/admin-users/user_overview/${data?.user?.id}`
                                        );
                                    }
                                    : undefined
                            }
                        />
                    </div>
                    <div className="pl-2">
                        <DropdownMenu>
                            <DropdownMenuTrigger className="focus:outline-none flex justify-center items-center">
                                <BsThreeDotsVertical className="text-font16 text-center font-bold flex justify-center items-center text-redColor cursor-pointer" />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                                align="end"
                                side={
                                    index >= allData.length - 2 && allData.length > 10
                                        ? "top"
                                        : "bottom"
                                }
                                className="right-0 bg-white drop-shadow-xl border-0 p-0 rounded-none"
                            >
                                {data?.user?.user_category !== "RETAILER" &&
                                    data?.user?.user_status === "APPROVED" && (
                                        <>
                                            <DropdownMenuItem
                                                onClick={
                                                    data?.user?.user_category !== "RETAILER" &&
                                                        data?.user?.user_status === "APPROVED"
                                                        ? () => {
                                                            handelMakeRetailer(data?.user?.contact_no);
                                                        }
                                                        : undefined
                                                }
                                                className="!border-b border-grayBorder hover:bg-grayBorder flex justify-center items-center py-[6px] px-2 text-font13 text-textColor font-medium capitalize text-center"
                                            >
                                                make retailer
                                            </DropdownMenuItem>
                                        </>
                                    )}
                                <DropdownMenuItem
                                    onClick={() => {
                                        // setTableAnyModal(true);
                                        // setTableItem(data as unknown as Record<string, string>);
                                    }}
                                    className="!border-b border-grayBorder hover:bg-grayBorder flex justify-center items-center py-[6px] px-2 text-font13 text-textColor font-medium capitalize text-center"
                                >
                                    manually credit/debit
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>,
            ];

            return (
                <tr
                    key={data?.custom_index}
                    className="!border-b border-grayBorder whitespace-nowrap  hover:bg-tableHover"
                >
                    {DataRows.map((item: string | React.ReactNode, index: number) => (
                        <TableAdminRows
                            key={index}
                            cell={item}
                            thIndex={index}
                            totalHeaders={partnerHeader.length}
                        />
                    ))}
                </tr>
            );
        });
    }, [allData, tableHeaderSort]);

    return (
        <>
            {/* <AdminContentWrapper> */}
            {/* SearchbarWrapper */}
            <AdminSorting
                page_size={page_size}
                setPage_size={setpage_size}
                setTableSearch={setSearch}
                setPageNumber={setpage_number}
                dataSize={total_items}
                filterData={filterData}
                setFilterData={setFilterData}
                setDateSelect={setDateSelect}
                extraChildren={
                    <>
                        <FilterDropdewn
                            filterOption={filterOption}
                            filterItem={filterItem || "Filter"}
                            setFilteritem={setFilteritem}
                        />
                        {statusFilter && (
                            <div className="flex items-center gap-1 px-2 py-1 bg-white border border-border text-sm">
                                <span>{statusFilter as string}</span>
                                <button
                                    type="button"
                                    className="text-err"
                                    onClick={() => {
                                        removeStatusFilter();
                                    }}
                                >
                                    <RxCross2 />
                                </button>
                            </div>
                        )}
                    </>
                }
            />

            {/* Table Component */}
            {/* <AdminTableWrapper> */}
            <TableBodyWrapperAdmin
                loader={loading}
                dataLength={allData.length}
                hsnHeader={partnerHeader as headerAdminProps[]}
            >
                {UsersRow}
            </TableBodyWrapperAdmin>
            {/* </AdminTableWrapper> */}

            {/* Pagination */}
            <AdminPagination
                totalPages={total_pages}
                pageNumber={current_page}
                setPageNumber={setpage_number}
                totalcount={total_items}
                page_size={dataSize}
            />
            {/* </AdminContentWrapper > */}

        </>
    );
};

export default UsersTable;

