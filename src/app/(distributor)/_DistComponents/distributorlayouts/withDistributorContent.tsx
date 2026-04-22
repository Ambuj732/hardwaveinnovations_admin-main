"use client";
import React from "react";
import DisContentWrapper from "./DisContentWrapper";
import DistributorSorting from "./distributorsorting/Sorting";
import DisTableWrapper from "./DisTableWrapper";
import DistributorPagination from "./DistributorPagination";
import useDistributorGetData from "@/hooks/DistributorHooks/useDistributorGetData";

type InjectedProps<T> = {
  allData: T[];
  setAllData: React.Dispatch<React.SetStateAction<T[]>>;
  loading: boolean;
};
const withDistributorContent = <T extends object, P extends object>(
  TableComponent: React.ComponentType<P & InjectedProps<T>>,
  apiUrl: string,
  className?: string,
  tableClassName?: string,
  payload?: { [key: string]: string },
  refresh?: string,
  filtersConfig?: {
    type: "select" | "date";
    name: string;
    label: string;
    options?: { value: string; label: string }[];
  }[],
  extraChildren?: React.ReactNode
) => {
  return function DistributorContentHOC(
    props: Omit<P, keyof InjectedProps<T>>
  ) {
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
    } = useDistributorGetData({
      URL: apiUrl,
      refresh: refresh,
      ...(payload && { payload: payload }),
    });

    return (
      <>
        <DisContentWrapper className={className}>
          {/* SearchbarWrapper */}
          <DistributorSorting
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
          />

          {/* Table Component */}
          <DisTableWrapper className={tableClassName}>
            <TableComponent
              allData={allData as T[]}
              setAllData={
                setallData as React.Dispatch<React.SetStateAction<T[]>>
              }
              loading={loading}
              {...(props as P)}
            />
          </DisTableWrapper>

          {/* Pagination */}
          <DistributorPagination
            totalPages={total_pages}
            pageNumber={current_page}
            setPageNumber={setpage_number}
            totalcount={total_items}
            page_size={dataSize}
          />
        </DisContentWrapper>
      </>
    );
  };
};

export default withDistributorContent;
