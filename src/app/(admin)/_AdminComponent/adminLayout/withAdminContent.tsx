"use client";
import useAdminGetData from "@/hooks/AdminHooks/useAdminGetData";
import React from "react";
import AdminPagination from "./AdminPagination";
import AdminSorting from "./sorting/AdminSorting";
type InjectedProps<T> = {
  allData: T[];
  setAllData: React.Dispatch<React.SetStateAction<T[]>>;
  loading: boolean;
};
const withAdminContent = <T extends object, P extends object>(
  TableComponent: React.ComponentType<P & InjectedProps<T>>,
  apiUrl: string,
  payload?: { [key: string]: string },
  refresh?: string | { [key: string]: string },
  filtersConfig?: {
    type: "select" | "date";
    name: string;
    label: string;
    options?: { value: string; label: string }[];
  }[],
  extraChildren?: React.ReactNode,
  importModal?: boolean,
  exportModal?: boolean,
  onImportClick?: () => void,
  onExportClick?: () => void
) => {
  return function RetailerContentHOC(props: Omit<P, keyof InjectedProps<T>>) {
    // Fetch data using the custom hook
    const {
      allData,
      setallData,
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
      URL: apiUrl,
      refresh: refresh as string,
      ...(payload && { payload: payload }),
    });

    return (
      <>
        {/* <AdminContentWrapper className={className}> */}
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
          filtersConfig={filtersConfig}
          extraChildren={extraChildren}
          importBtn={importModal}
          ExportBtn={exportModal}
          OnImportBtn={onImportClick}
          OnExportBtn={onExportClick}
        />

        {/* Table Component */}
        {/* <AdminTableWrapper className={tableClassName}> */}
        <TableComponent
          allData={allData as T[]}
          setAllData={setallData as React.Dispatch<React.SetStateAction<T[]>>}
          loading={loading}
          {...(props as P)}
        />
        {/* </AdminTableWrapper> */}

        {/* Pagination */}
        <AdminPagination
          totalPages={total_pages}
          pageNumber={current_page}
          setPageNumber={setpage_number}
          totalcount={total_items}
          page_size={dataSize}
        />
        {/* </AdminContentWrapper> */}
      </>
    );
  };
};

export default withAdminContent;
