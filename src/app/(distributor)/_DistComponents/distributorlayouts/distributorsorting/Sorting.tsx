"use client";
import React, { useEffect, useState } from "react";
import PageSize from "./PageSize";
import TableSearch from "./TableSearch";
import DateSelect from "./DateSelect";
import FilterButton from "./FilterButton";
import FilterDrawer from "./FilterDrawer";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { SubmitHandler, useForm } from "react-hook-form";
import FormInputSelect from "../../forminputs/FormInputSelect";
import ForminputDate from "../../forminputs/ForminputDate";
import { ModalButton } from "@/components/Buttons/ModalButton";
import moment from "moment";

// Yup schema
const schema = yup
  .object({
    days: yup.string().optional(),
    transaction_status: yup.string().optional(),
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
  })
  .required();

type Inputs = yup.InferType<typeof schema>;

const transactionStatusOptions = [
  { value: "SUCCESS", label: "SUCCESS" },
  { value: "FAILED", label: "FAILED" },
];

const DistributorSorting = ({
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
}: {
  page_size: number;
  setPage_size: React.Dispatch<React.SetStateAction<number>>;
  setTableSearch: React.Dispatch<React.SetStateAction<string>>;
  setPageNumber: React.Dispatch<React.SetStateAction<number>>;
  dataSize: number;
  setDateSelect: React.Dispatch<React.SetStateAction<string>>;
  filterData: {
    filter_date_value: string;
    start_date: Date | null;
    end_date: Date | null;
    transaction_status: string;
    days: string;
    fromDate: Date | null;
    toDate: Date | null;
  };
  setFilterData: React.Dispatch<
    React.SetStateAction<{
      filter_date_value: string;
      start_date: Date | null;
      end_date: Date | null;
      transaction_status: string;
      days: string;
      fromDate: Date | null;
      toDate: Date | null;
    }>
  >;
  filtersConfig?: {
    type: "select" | "date";
    name: string;
    label: string;
    options?: { value: string; label: string }[];
  }[];
  extraChildren?: React.ReactNode;
}) => {
  const [filterDrawer, setFilterDrawer] = useState(false);

  const {
    control,
    watch,
    setValue,
    handleSubmit,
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

  const onSubmit: SubmitHandler<Inputs> = (data) => {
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

    setFilterData({
      filter_date_value: data.days || "",
      start_date: data.fromDate || null,
      end_date: data.toDate || null,
      transaction_status: data.transaction_status || "",
      days: data.days || "",
      fromDate: data.fromDate || null,
      toDate: data.toDate || null,
    });

    setFilterDrawer(false);
  };

  const filterButtonClick = () => {
    setFilterDrawer(true);
  };

  useEffect(() => {
    if (days !== "custom") {
      setValue("fromDate", null);
      setValue("toDate", null);
    }
  }, [days, setValue]);

  useEffect(() => {
    if (filterData) {
      Object.keys(filterData).forEach((key) => {
        setValue(key as keyof Inputs, filterData[key as keyof Inputs]);
      });
    }
  }, [filterData, filterDrawer]);
  return (
    <>
      {filterDrawer && (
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
                  setFilterDrawer(false);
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
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Render Filters Dynamically */}
            {filtersConfig &&
              filtersConfig.map((filter) => {
                if (filter.type === "select") {
                  return (
                    <FormInputSelect
                      key={filter.name}
                      options={filter.options || []}
                      name={filter.name}
                      selectLabel={filter.label}
                      setSelectSearchValue={() => {}}
                      control={control}
                      errors={errors}
                      mandatory={false}
                    />
                  );
                }
              })}

            {/* <FormInputSelect
              selectLabel="Transaction Status"
              options={transactionStatusOptions}
              setSelectSearchValue={() => {}}
              name="transaction_status"
              setValue={setValue}
              control={control}
              errors={errors}
              mandatory={true}
            /> */}

            <ForminputDate
              dateLabel="From Date"
              dateName="fromDate"
              dateplaceholder="From Date"
              control={control}
              errors={errors}
              // mandatory={true}
              maxdate={toDate}
            />

            <ForminputDate
              dateLabel="To Date"
              dateName="toDate"
              dateplaceholder="To Date"
              control={control}
              errors={errors}
              // mandatory={true}
            />

            <div className="flex gap-2">
              <ModalButton
                closeButtonText="clear"
                submitButtonText="Apply"
                handleClose={() => {
                  reset();
                  // setFilterData({
                  //   days: "",
                  //   transaction_status: "",
                  //   fromDate: null,
                  //   toDate: null,
                  //   start_date: null,
                  //   end_date: null,
                  //   filter_date_value: "",
                  // });
                }}
                isSubmitting={isSubmitting}
              />
            </div>
          </form>
        </FilterDrawer>
      )}

      <div className="w-full border-b border-grayBorder py-2 px-3">
        <div className="flex justify-start md:justify-between gap-x-2 w-full">
          <div className="gap-x-3 hidden lg:flex justify-start">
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

            {filterData.transaction_status && (
              <>
                <div className="flex items-center gap-1 px-2 py-1 bg-white border border-grayBorder text-sm whitespace-nowrap">
                  <span>{filterData.transaction_status}</span>
                  <button
                    type="button"
                    className="text-redColor"
                    onClick={() => {
                      setFilterData((prev) => ({
                        ...prev,
                        transaction_status: "",
                      }));
                      setValue("transaction_status", "");
                    }}
                  >
                    ×
                  </button>
                </div>
              </>
            )}
            {filterData?.filter_date_value !== "custom" &&
              filterData?.filter_date_value && (
                <>
                  <div className="flex items-center gap-1 px-2 py-1 bg-white border border-grayBorder text-sm whitespace-nowrap">
                    <span>{filterData?.filter_date_value}</span>
                    <button
                      type="button"
                      className="text-redColor"
                      onClick={() => {
                        setFilterData((prev) => ({
                          ...prev,
                          filter_date_value: "",
                        }));
                        setValue("filter_date_value", "");
                      }}
                    >
                      ×
                    </button>
                  </div>
                </>
              )}
            {filterData?.start_date && (
              <>
                <div className="flex items-center gap-1 px-2 py-1 bg-white border border-grayBorder text-sm whitespace-nowrap">
                  <span>
                    {moment(filterData?.start_date).format("DD-MM-YYYY") +
                      " - " +
                      moment(filterData?.end_date).format("DD-MM-YYYY")}
                  </span>
                  <button
                    type="button"
                    className="text-redColor"
                    onClick={() => {
                      setFilterData((prev) => ({
                        ...prev,
                        start_date: null,
                        end_date: null,
                        filter_date_value: "",
                      }));
                      setValue("start_date", "");
                      setValue("end_date", "");
                      setValue("filter_date_value", "");
                    }}
                  >
                    ×
                  </button>
                </div>
              </>
            )}
          </div>

          <div className="relative flex items-center w-full md:w-auto rounded-[4px] gap-x-2">
            {setTableSearch && <TableSearch setTableSearch={setTableSearch} />}
            {filterButtonClick && (
              <div className="relative shadow-lg">
                <FilterButton filterButtonClick={filterButtonClick} />
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default DistributorSorting;

// !!!!========================================== do not remove this code ========================================
// "use client";
// import React, { useEffect, useState } from "react";
// import PageSize from "./PageSize";
// import TableSearch from "./TableSearch";
// import DateSelect from "./DateSelect";
// import FilterButton from "./FilterButton";
// import FilterDrawer from "./FilterDrawer";
// import * as yup from "yup";
// import { yupResolver } from "@hookform/resolvers/yup";
// import { SubmitHandler, useForm } from "react-hook-form";
// import FormInputSelect from "../../forminputs/FormInputSelect";
// import ForminputDate from "../../forminputs/ForminputDate";

// const schema = yup.object({
//   days: yup.string().optional(),
//   filter_date_value: yup.string().optional(),
//   start_date: yup.date().optional().nullable(),
//   end_date: yup.date().optional().nullable(),
//   transaction_status: yup.string().optional(),
//   fromDate: yup
//     .date()
//     .nullable()
//     .optional()
//     .when("days", {
//       is: "custom",
//       then: (schema) => schema.required("From Date is required"),
//       otherwise: (schema) => schema.nullable(),
//     }),
//   toDate: yup
//     .date()
//     .nullable()
//     .optional()
//     .when("days", {
//       is: "custom",
//       then: (schema) => schema.required("To Date is required"),
//       otherwise: (schema) => schema.nullable(),
//     }),
// });

// type Inputs = yup.InferType<typeof schema>;

// const transactionStatusOptions = [
//   { value: "APPROVED", label: "APPROVED" },
//   { value: "FAILED", label: "FAILED" },
// ];

// const Sorting = ({
//   page_size,
//   setPage_size,
//   setTableSearch,
//   setPageNumber,
//   dataSize,
//   dateSelect,
//   setDateSelect,
// }: {
//   page_size: number;
//   setPage_size: React.Dispatch<React.SetStateAction<number>>;
//   setTableSearch: React.Dispatch<React.SetStateAction<string>>;
//   setPageNumber: React.Dispatch<React.SetStateAction<number>>;
//   dataSize: number;
//   dateSelect: string;
//   setDateSelect: React.Dispatch<React.SetStateAction<string>>;
// }) => {
//   const [filterDrawer, setFilterDrawer] = useState(false);
//   const [filterData, setFilterData] = useState<Inputs>({
//     filter_date_value: "",
//     start_date: null,
//     end_date: null,
//     transaction_status: "",
//     days: "",
//   });

//   const {
//     control,
//     watch,
//     setValue,
//     handleSubmit,
//     reset,
//     setError,
//     formState: { errors },
//   } = useForm<Inputs>({
//     mode: "all",
//     resolver: yupResolver(schema),
//   });
//   const { days, toDate } = watch();

//   const onSubmit: SubmitHandler<Inputs> = (data) => {
//     if (data.toDate && data.toDate > new Date()) {
//       setError("toDate", {
//         type: "manual",
//         message: "To Date must be less than or equal to current date",
//       });
//       return;
//     }
//     if (data.fromDate && data.toDate && data.fromDate > data.toDate) {
//       setError("fromDate", {
//         type: "manual",
//         message: "From Date must be less than or equal to To Date",
//       });
//       return;
//     }

//     setFilterData({
//       filter_date_value: data.days,
//       start_date: data.fromDate || null,
//       end_date: data.toDate || null,
//       transaction_status: data.transaction_status,
//     });
//     setFilterDrawer(false);
//   };

//   const filterButtonClick = () => {
//     setFilterDrawer(true);
//   };

//   useEffect(() => {
//     if (days !== "custom") {
//       setValue("fromDate", null);
//       setValue("toDate", null);
//     }
//   }, [days]);

//   useEffect(() => {
//     if (filterData) {
//       Object.keys(filterData).forEach((key) => {
//         setValue(key as keyof Inputs, filterData[key as keyof Inputs]);
//       });
//     }
//   }, [filterData]);

//   return (
//     <>
//       {filterDrawer && (
//         <FilterDrawer
//           DrawerToggle={filterDrawer}
//           handleDrawerClose={() => {
//             setFilterDrawer(false);
//             reset();
//           }}
//         >
//           <div className="flex gap-2 lg:hidden">
//             {dataSize > 20 && (
//               <PageSize
//                 page_size={page_size}
//                 setPage_size={setPage_size}
//                 setTableSearch={setTableSearch}
//                 setPageNumber={setPageNumber}
//               />
//             )}
//             <DateSelect
//               dateSelect={dateSelect}
//               setDateSelect={setDateSelect}
//               setPageNumber={setPageNumber}
//               setPage_size={setPage_size}
//               setTableSearch={setTableSearch}
//             />
//           </div>

//           <form onSubmit={handleSubmit(onSubmit)}>
//             {" "}
//             {Object.keys(filterData) && (
//               <>
//                 {/* Days Select Field */}
//                 <FormInputSelect
//                   selectLabel="Transaction Status"
//                   options={transactionStatusOptions}
//                   setSelectSearchValue={() => {}}
//                   name="transaction_status"
//                   setValue={setValue}
//                   control={control}
//                   errors={errors}
//                   mandatory={true}
//                 />

//                 {/* {transactionStatusOptions &&
//                   transactionStatusOptions?.length > 0 && (
//                     <FormInputSelect
//                       options={transactionStatusOptions}
//                       name="transaction_status"
//                       selectLabel="Transaction Status"
//                       setSelectSearchValue={""}
//                       control={control}
//                       errors={errors}
//                       mandatory={false}
//                     />
//                   )} */}

//                 {/* Conditional Fields for Custom Date Range */}

//                 <ForminputDate
//                   dateLabel="From Date"
//                   dateName="fromDate"
//                   dateplaceholder="From Date"
//                   control={control}
//                   errors={errors}
//                   mandatory={true}
//                   maxdate={toDate}
//                 />
//                 <ForminputDate
//                   dateLabel="To Date"
//                   dateName="toDate"
//                   dateplaceholder="To Date"
//                   control={control}
//                   errors={errors}
//                   mandatory={true}
//                 />
//               </>
//             )}
//           </form>
//         </FilterDrawer>
//       )}
//       <div className="w-full border-b border-border  py-2 px-3">
//         <div className="flex justify-start md:justify-between gap-x-2 w-full">
//           {/* Left Section */}
//           <div className="gap-x-3 hidden lg:flex justify-start">
//             {/* Page Size */}
//             {dataSize > 20 && (
//               <PageSize
//                 page_size={page_size}
//                 setPage_size={setPage_size}
//                 setTableSearch={setTableSearch}
//                 setPageNumber={setPageNumber}
//               />
//             )}
//             <DateSelect
//               dateSelect={dateSelect}
//               setDateSelect={setDateSelect}
//               setPageNumber={setPageNumber}
//               setPage_size={setPage_size}
//               setTableSearch={setTableSearch}
//             />

//             {/* Export */}
//             {/* {isChicked && setOptionSelect && (
//               <OptionSelect
//                 optionSelect={optionSelect || ""}
//                 setOptionSelect={setOptionSelect}
//               />
//             )} */}

//             {/* Filter Dropdown */}
//             {/* {isFilterDropdewn && (
//               <FilterDropdown
//                 filterOption={filterOption}
//                 filterItem={filterItem}
//                 setFilteritem={
//                   setFilteritem as React.Dispatch<React.SetStateAction<string>>
//                 }
//               />
//             )} */}

//             {/* Filter Item Children */}
//             {/* {filterItemchildren} */}
//           </div>
//           <div className="relative flex items-center w-full md:w-auto rounded-[4px] gap-x-2">
//             {/* Search Bar */}
//             {setTableSearch && <TableSearch setTableSearch={setTableSearch} />}

//             {/* Filter Button */}
//             {filterButtonClick && (
//               <div className="relative">
//                 <FilterButton filterButtonClick={filterButtonClick} />
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Sorting;
