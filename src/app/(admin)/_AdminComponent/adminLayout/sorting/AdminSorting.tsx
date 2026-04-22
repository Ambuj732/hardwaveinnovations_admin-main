"use client";
import loader from "@/img/btnLoader.gif";
import { yupResolver } from "@hookform/resolvers/yup";
import moment from "moment";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import { FaFilter } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import { LuListFilter } from "react-icons/lu";
import { SlCalender } from "react-icons/sl";
import useOnClickOutside from "use-onclickoutside";
import * as yup from "yup";
import FromToDateInput from "../../admin_forminputs/FromToDateInput";
import DateSelect from "./DateSelect";
import FilterDrawer from "./FilterDrawer";
import PageSize from "./PageSize";
import TableSearch from "./TableSearch";

const schema = yup.object({
  days: yup.string().optional(),
  fromDate: yup
    .date()
    .nullable()
    .when("days", {
      is: "custom",
      then: (schema) => schema.required("From Date is required"),
      otherwise: (schema) => schema.nullable(),
    }),
  toDate: yup
    .date()
    .nullable()
    .when("days", {
      is: "custom",
      then: (schema) => schema.required("To Date is required"),
      otherwise: (schema) => schema.nullable(),
    }),
});

interface Props {
  ExportBtn?: boolean;
  OnExportBtn?: () => void;
  OnImportBtn?: () => void;
  importBtn?: boolean;
  isFilterButton?: boolean;
  drawer?: boolean;
  page_size: number;
  setDrawer?: React.Dispatch<React.SetStateAction<boolean>>;
  setPage_size: React.Dispatch<React.SetStateAction<number>>;
  setTableSearch: React.Dispatch<React.SetStateAction<string>>;
  setPageNumber: React.Dispatch<React.SetStateAction<number>>;
  setDateSelect: React.Dispatch<React.SetStateAction<string>>;
  dataSize: number;
  extraChildren?: React.ReactNode;
  setFilterData: React.Dispatch<
    React.SetStateAction<{
      [key: string]: string | Date | null;
    }>
  >;
  filterData: {
    [key: string]: string | Date | null;
  };
  filtersConfig?: {
    type: "select" | "date";
    name: string;
    label: string;
    options?: { value: string; label: string }[];
  }[];
}

function AdminSorting({
  isFilterButton,
  OnExportBtn,
  importBtn,
  ExportBtn,
  OnImportBtn,
  page_size,
  setPage_size,
  setTableSearch,
  setPageNumber,
  dataSize,
  setDateSelect,
  filterData,
  setFilterData,
  filtersConfig,
  extraChildren,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [mobFilter, setMobFilter] = useState(false);

  const [filterDrawer, setFilterDrawer] = useState(false);

  const {
    control,
    watch,
    setValue,
    handleSubmit,
    resetField,
    reset,
    setError,

    formState: { errors, isSubmitting },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } = useForm<any>({
    mode: "all",
    resolver: yupResolver(schema),
  });

  const { days, toDate } = watch();

  const data = watch();

  const onSubmit: SubmitHandler<FieldValues> = (data) => {
    if (data.toDate && data.toDate > new Date()) {
      setError("toDate", {
        type: "manual",
        message: "To Date must be less than or equal to current date",
      });
      return;
    }
    if (data.fromDate && data.toDate && data.fromDate > data.toDate) {
      setError("fromDate", {
        type: "manual",
        message: "From Date must be less than or equal to To Date",
      });
      return;
    }
    const dynamicData: { [key: string]: string | Date | null } = {};

    // Dynamically add all fields from data
    Object.entries(data).forEach(([key, value]) => {
      dynamicData[key] = value; // Or null, or "" depending on needs
    });

    // setFilterData(dynamicData);

    setFilterData({
      ...dynamicData,
      start_date: data.fromDate || null,
      end_date: data.toDate || null,
      fromDate: data.fromDate || null,
      toDate: data.toDate || null,
    });

    setFilterDrawer(false);
  };

  useEffect(() => {
    if (days !== "custom") {
      setValue("fromDate", null);
      setValue("toDate", null);
    }
  }, [days, setValue]);

  useOnClickOutside(ref as React.RefObject<HTMLElement>, () => {
    setMobFilter(false);
  });

  const filterButtonClick = () => {
    setFilterDrawer(true);
  };

  return (
    <>
      {filterDrawer && (
        <>
          <FilterDrawer
            DrawerToggle={filterDrawer}
            handleDrawerClose={() => {
              setFilterDrawer(false);
              // reset();
              if (!data.filter_date_value && filterData.filter_date_value) {
                setFilterData((prev) => ({
                  ...prev,
                  filter_date_value: "",
                }));
              }
              if (!data.transaction_status && filterData.transaction_status) {
                setFilterData((prev) => ({
                  ...prev,
                  transaction_status: "",
                }));
              }
            }}
          >
            <div className="flex gap-2 lg:hidden">
              {dataSize > 20 && (
                <PageSize
                  page_size={page_size}
                  setPage_size={setPage_size}
                  handelPageSizeSelect={() => {
                    setPageNumber(1);
                    setTableSearch("");
                  }}
                />
              )}
              <DateSelect
                setDateSelect={setDateSelect}
                setPageNumber={setPageNumber}
                setPage_size={setPage_size}
                setTableSearch={setTableSearch}
                setFilterData={
                  setFilterData as React.Dispatch<
                    React.SetStateAction<{
                      start_date: Date | null;
                      end_date: Date | null;
                      fromDate: Date | null;
                      toDate: Date | null;
                    }>
                  >
                }
              />

              {extraChildren}

              {filterData?.start_date && (
                <>
                  <div className="flex items-center gap-x-2  !py-[5px] h-full px-[10px] border border-lineColor relative ">
                    <SlCalender className="text-redColor size-4" />
                    <span className="text-textColor text-font13 font-normal">
                      {moment(filterData?.start_date).format("D MMM YYYY") +
                        " - " +
                        moment(filterData?.end_date).format("D MMM YYYY")}
                    </span>
                    <button
                      type="button"
                      className="cursor-pointer bg-transparent outline-none"
                      onClick={() => {
                        setFilterData((prev) => ({
                          ...prev,
                          start_date: null,
                          end_date: null,
                          filter_date_value: "",
                        }));
                        resetField("start_date");
                        resetField("end_date");
                        resetField("fromDate");
                        resetField("toDate");
                        resetField("filter_date_value");
                      }}
                    >
                      <IoMdClose className="text-redColor size-4 " />
                    </button>
                  </div>
                </>
              )}
              {/* importBtn */}
              {importBtn && (
                <button
                  type="button"
                  className="border border-lineColor px-3 text-textColor text-font14 uppercase cursor-pointer"
                  onClick={OnImportBtn}
                >
                  import
                </button>
              )}
              {/* export */}
              {ExportBtn && (
                <button
                  type="button"
                  className="border border-lineColor px-3 text-textColor text-font14 uppercase cursor-pointer"
                  onClick={OnExportBtn}
                >
                  export
                </button>
              )}
            </div>
            {extraChildren}
            <form onSubmit={handleSubmit(onSubmit)}>
              <FromToDateInput
                label="From Date"
                InputName="fromDate"
                placeholder="From Date"
                control={control}
                errors={errors}
                mandatory={true}
                maxdate={toDate}
              />
              <FromToDateInput
                label="To Date"
                InputName="toDate"
                placeholder="To Date"
                control={control}
                errors={errors}
                mandatory={true}
              />
              <div className="relative w-full mt-5 justify-center flex gap-x-3">
                <button
                  type="button"
                  className="redBtn"
                  onClick={() => {
                    reset();
                  }}
                >
                  Clear
                </button>
                <button type="submit" className="redBtn">
                  <div className="flex justify-center items-center">
                    {isSubmitting ? (
                      <Image
                        unoptimized={true}
                        src={loader}
                        alt="loader"
                        width={0}
                        height={0}
                        className="md:w-[21px] md:h-[21px] w-[18px] h-[18px]"
                      />
                    ) : (
                      "Apply"
                    )}
                  </div>
                </button>
              </div>
            </form>
          </FilterDrawer>
        </>
      )}
      <div className="w-full p-2 border-b border-lineColor">
        <div className="flex justify-between w-full">
          {/* <div className="relative block md:hidden">
            <button
              type="button"
              className="min-w-[40px] h-full flex items-center justify-center border border-lineColor me-2"
              onClick={() => setMobFilter(true)}
            >
              <LuListFilter className="size-4 text-redColor" />
            </button>
            {mobFilter && (
              <div
                className="border border-lineColor min-w-[200px] p-2 absolute top-[35px] left-0 bg-white shadow-lg"
                ref={ref}
              >
                mobile view
              </div>
            )}
          </div> */}
          <div className="relative w-full hidden md:flex gap-x-2">
            {dataSize > 20 && (
              <PageSize
                page_size={page_size}
                setPage_size={setPage_size}
                handelPageSizeSelect={() => {
                  setPageNumber(1);
                  setTableSearch("");
                }}
              />
            )}
            <DateSelect
              setDateSelect={setDateSelect}
              setPageNumber={setPageNumber}
              setPage_size={setPage_size}
              setTableSearch={setTableSearch}
              setFilterData={
                setFilterData as React.Dispatch<
                  React.SetStateAction<{
                    start_date: Date | null;
                    end_date: Date | null;
                    fromDate: Date | null;
                    toDate: Date | null;
                  }>
                >
              }
            />

            {extraChildren}

            {filterData?.start_date && (
              <>
                <div className="flex items-center gap-x-2  !py-[5px] h-full px-[10px] border border-lineColor relative ">
                  <SlCalender className="text-redColor size-4" />
                  <span className="text-textColor text-font13 font-normal">
                    {moment(filterData?.start_date).format("D MMM YYYY") +
                      " - " +
                      moment(filterData?.end_date).format("D MMM YYYY")}
                  </span>
                  <button
                    type="button"
                    className="cursor-pointer bg-transparent outline-none"
                    onClick={() => {
                      setFilterData((prev) => ({
                        ...prev,
                        start_date: null,
                        end_date: null,
                        filter_date_value: "",
                      }));
                      resetField("start_date");
                      resetField("end_date");
                      resetField("fromDate");
                      resetField("toDate");
                      resetField("filter_date_value");
                    }}
                  >
                    <IoMdClose className="text-redColor size-4 " />
                  </button>
                </div>
              </>
            )}
            {/* importBtn */}
            {importBtn && (
              <button
                type="button"
                className="border border-lineColor px-3 text-textColor text-font14 uppercase cursor-pointer"
                onClick={OnImportBtn}
              >
                import
              </button>
            )}
            {/* export */}
            {ExportBtn && (
              <button
                type="button"
                className="border border-lineColor px-3 text-textColor text-font14 uppercase cursor-pointer"
                onClick={OnExportBtn}
              >
                export
              </button>
            )}
          </div>
          <div className="relative w-full justify-between md:justify-end flex gap-x-2">
            {filterButtonClick && (
              <div
                className="max-w-[37px] w-full h-full flex items-center justify-center cursor-pointer border border-lineColor"
                onClick={() => filterButtonClick()}
              >
                <FaFilter className="size-4 text-redColor" />
              </div>
            )}
            {setTableSearch && <TableSearch setTableSearch={setTableSearch} />}
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminSorting;
