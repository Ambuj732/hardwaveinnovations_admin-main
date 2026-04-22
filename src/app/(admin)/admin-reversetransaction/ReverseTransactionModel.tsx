"use client";
import { ModalButton } from "@/components/Buttons/ModalButton";
import ModalWrapperOverflow from "@/components/modal/ModalWrapperOverflow";
import { AdminContext } from "@/context/AdminContext";
import useAdminGetData from "@/hooks/AdminHooks/useAdminGetData";
import { ToFixedTwo } from "@/lib/utils";
import { yupResolver } from "@hookform/resolvers/yup";
import React, { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";
import { handleReverseTransaction } from "@/apis/adminApis/ReversTransaction";
import FormInputText from "../_AdminComponent/admin_forminputs/FormInputText";
import FormAdminSelectStateValue from "../_AdminComponent/admin_forminputs/FormAdminSelectStateValue";

const reverseTransactionSchema = yup.object().shape({
  service_id: yup.string().required("Service is required"),
  transaction_id: yup.string().required("Transaction ID is required"),
});

type Inputs = yup.InferType<typeof reverseTransactionSchema>;

const ReverseTransactionModel = ({
  modalToggle,
  setModalToggle,
}: {
  modalToggle: boolean;
  setModalToggle: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const { setAdminWalletChange } = AdminContext();

  const [refreshTime, setRefreshTime] = useState("");
  const [checkTransactionButton, setCheckTransactionButton] = useState(false);
  const [selectedValue, setSelectedValue] = useState<{
    value: string;
    label: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    control,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(reverseTransactionSchema),
  });

  const { service_id, transaction_id } = watch();

  // const { allData: selectData } = useAdminGetDataForSelect({
  //   URL: "admin_hub/master/service-provider/",
  //   label: "provider_label",
  //   value: "sp_id",
  // });

  const { allData: selectData, setSearch } = useAdminGetData({
    URL: "admin_hub/master/service-provider/",
  });

  const selectOption = selectData?.map(
    (item: { sp_id: string; provider_label: string }) => ({
      value: item?.sp_id,
      label: item?.provider_label,
    })
  );

  const { fullResponse: reverseTransaction, loading } = useAdminGetData({
    URL: "admin_hub/admin/service/charges/reverse/",
    payload: {
      transaction_id: transaction_id,
      sp_id: service_id,
      is_reverse: true,
    },
    refresh: refreshTime,
  });

  const onSubmit: SubmitHandler<Inputs> = async (data: Inputs) => {
    const formData = new FormData();
    formData.append("sp_id", data.service_id);
    formData.append("transaction_id", data.transaction_id);

    const response = await handleReverseTransaction(formData);
    if (response?.status === "success") {
      toast.success(response?.message || response?.msg);
      setModalToggle(false);
      reset();
      setAdminWalletChange(new Date().toString());
    } else {
      toast.error(response?.message || response?.msg);
    }
  };

  useEffect(() => {
    if (transaction_id) {
      if (
        (reverseTransaction as unknown as { status: string })?.status ===
        "success"
      ) {
        toast.success(
          (reverseTransaction as unknown as { message: string })?.message ||
          (reverseTransaction as unknown as { msg: string })?.msg
        );
        setCheckTransactionButton(true);
      } else {
        toast.error(
          (reverseTransaction as unknown as { message: string })?.message ||
          (reverseTransaction as unknown as { msg: string })?.msg ||
          "no transaction found"
        );
      }
    }
  }, [reverseTransaction]);

  return (
    <>
      <ModalWrapperOverflow
        model={modalToggle}
        modeltitle="Reverse Transaction"
        className="max-w-[800px]"
        handleClose={() => {
          reset();
          setModalToggle(false);
        }}
      >
        <form className="p-4" onSubmit={handleSubmit(onSubmit)}>
          <FormAdminSelectStateValue
            options={selectOption}
            name="service_id"
            selectLabel="Service"
            setSelectSearchValue={setSearch}
            control={control}
            errors={errors}
            mandatory={true}
            selectedValue={selectedValue}
            onChange={(selected: { value: string; label: string }) => {
              setSelectedValue(selected);
            }}
          />
          {service_id && (
            <FormInputText
              inputname="transaction_id"
              inputLable="Transaction ID"
              register={register}
              errors={errors}
              mandatory={true}
            />
          )}
          {transaction_id && !checkTransactionButton && (
            <button
              type="button"
              onClick={() => {
                setRefreshTime(new Date().toString());
              }}
              className="btn-red cursor-pointer"
              disabled={loading}
            >
              {loading ? "Loading..." : "Check Transaction"}
            </button>
          )}
          {checkTransactionButton && transaction_id && (
            <>
              <div className="overflow-x-auto horizontal-scroll">
                <table className="border border-grayBorder max-w-full">
                  <thead>
                    <tr>
                      <th className="border border-grayBorder px-2 py-2 whitespace-nowrap text-font13 text-start">
                        user ID
                      </th>
                      <th className="border border-grayBorder px-2 py-2 whitespace-nowrap text-font13 text-start">
                        Effective Wallet
                      </th>
                      <th className="border border-grayBorder px-2 py-2 whitespace-nowrap text-font13 text-start">
                        Effective Type
                      </th>
                      <th className="border border-grayBorder px-2 py-2 whitespace-nowrap text-font13 text-start">
                        Reverse Type
                      </th>
                      <th className="border border-grayBorder px-2 py-2 whitespace-nowrap text-font13 text-start">
                        Current Balance
                      </th>
                      <th className="border border-grayBorder px-2 py-2 whitespace-nowrap text-font13 text-start">
                        Effective Amount
                      </th>
                      <th className="border border-grayBorder px-2 py-2 whitespace-nowrap text-font13 text-start">
                        New Balance
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(
                      reverseTransaction as {
                        data: {
                          results: {
                            id: string;
                            pud_unique_id: string;
                            effective_wallet: string;
                            effective_type: string;
                            reverse_type: string;
                            current_balance: string;
                            effective_amt: string;
                            new_balance: string;
                          }[];
                        };
                      }
                    )?.data?.results?.map(
                      (item: {
                        id: string;
                        pud_unique_id: string;
                        effective_wallet: string;
                        effective_type: string;
                        reverse_type: string;
                        current_balance: string;
                        effective_amt: string;
                        new_balance: string;
                      }) => (
                        <tr key={item.id}>
                          <td className="border border-grayBorder px-2 py-2 whitespace-nowrap text-font13 text-start">
                            {item.pud_unique_id}
                          </td>
                          <td className="border border-grayBorder px-2 py-2 whitespace-nowrap text-font13 text-start">
                            {item.effective_wallet}
                          </td>
                          <td className="border border-grayBorder px-2 py-2 whitespace-nowrap text-font13 text-start">
                            {item.effective_type}
                          </td>
                          <td className="border border-grayBorder px-2 py-2 whitespace-nowrap text-font13 text-start">
                            {item.reverse_type}
                          </td>
                          <td className="border border-grayBorder px-2 py-2 whitespace-nowrap text-font13 text-start">
                            {ToFixedTwo(item.current_balance)}
                          </td>
                          <td
                            className={`border border-grayBorder px-2 py-2 whitespace-nowrap text-font13 text-start ${item.reverse_type === "CR"
                              ? "text-green-500"
                              : "text-red-500"
                              }`}
                          >
                            {ToFixedTwo(item.effective_amt)}
                          </td>
                          <td className="border border-border px-2 py-2 whitespace-nowrap text-font13 text-start">
                            {ToFixedTwo(item.new_balance)}
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>
              <div className="flex justify-center pt-2 gap-2">
                <ModalButton
                  isSubmitting={isSubmitting}
                  handleClose={() => {
                    reset();
                    setModalToggle(false);
                  }}
                />
              </div>
            </>
          )}
        </form>
      </ModalWrapperOverflow>
    </>
  );
};
export default ReverseTransactionModel;


// "use client";
// import InputTable from "@/component/FormField/InputTable";
// import SelectInput from "@/component/FormField/SelectInput";
// import React from "react";
// import { AiOutlineCloseCircle } from "react-icons/ai";
// const options = [
//   { value: "chocolate", label: "Chocolate" },
//   { value: "strawberry", label: "Strawberry" },
//   { value: "vanilla", label: "Vanilla" },
// ];
// interface Props {
//   bannerModel: boolean;
//   setBannerModel: React.Dispatch<React.SetStateAction<boolean>>;
//   loading: boolean;
//   setLoading: React.Dispatch<React.SetStateAction<boolean>>;
// }

// const ReverseTransactionModel = ({ setBannerModel, bannerModel }: Props) => {
//   return (
//     <>
//       {bannerModel && (
//         <div className=" overflow-y-auto overflow-x-hidden p-4 fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
//           <div className="relative  w-full max-w-[500px] rounded-md bg-white max-h-full">
//             <div className="h-full bg-white w-full rounded-md">
//               <div className="px-3 py-3 w-full bg-grayColor rounded-t-md border-b border-lineColor ">
//                 <div className="flex items-center justify-between">
//                   <h5 className="text-textColor text-font16 font-semibold uppercase">
//                     Reverse Transaction
//                   </h5>
//                   <AiOutlineCloseCircle
//                     className="text-redColor size-5 cursor-pointer"
//                     onClick={() => setBannerModel(false)}
//                   />
//                 </div>
//               </div>
//               <div className="p-3 md:p-4 w-full">
//                 <form>
//                   <SelectInput
//                     option={options}
//                     label="Service"
//                     placeholder="Select Service"
//                     InputName="bannerType"
//                     mandatory={true}
//                   />
//                   <InputTable
//                     type="text"
//                     label="Transaction ID"
//                     placeholder="Enter Transaction ID"
//                     InputName="title"
//                     mandatory={true}
//                   />
//                 </form>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default ReverseTransactionModel;
