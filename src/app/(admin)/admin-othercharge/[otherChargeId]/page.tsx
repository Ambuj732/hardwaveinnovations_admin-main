"use client";
import { handleOtherChargeModel } from "@/apis/adminApis/OtherChargeApi";
import Breadcrumb from "@/component/global/Breadcrumb";
import DeleteModel from "@/component/global/DeleteModel";
import useAdminGetData from "@/hooks/AdminHooks/useAdminGetData";
import { yupResolver } from "@hookform/resolvers/yup";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { GiCheckMark } from "react-icons/gi";
import { PiTrashFill } from "react-icons/pi";
import { RiEdit2Fill } from "react-icons/ri";
import * as yup from "yup";
import AdminStaticValueShow from "../../_AdminComponent/AdminStaticValueShow";
import FormAdminSelectStateValue from "../../_AdminComponent/admin_forminputs/FormAdminSelectStateValue";
import FormInputHandel from "../../_AdminComponent/admin_forminputs/FormInputHandel";
import FormSelectHandel from "../../_AdminComponent/admin_forminputs/FormSelectHandel";
import { findLabel } from "../../_AdminComponent/admin_forminputs/findLabel";
import SlabChargeModal from "./SlabChargeModal";
import FormInputText from "../../_AdminComponent/admin_forminputs/FormInputText";

const otherChargeSchema = yup.object().shape({
  charge_type: yup.string().optional(),
  charge: yup.string().optional(),
  charge_rate_type: yup.string().required("Charge rate type is required"),
  hsn_sac: yup.string().required("HSN/SAC is required"),
});

type Inputs = {
  minimum: string;
  maximum: string;
  charge_type: string;
  charge: string;
  charge_rate_type: string;
  hsn_sac: string;
};

const ChargeRateTypeOption = [
  { value: "is_flat", label: "Fixed" },
  { value: "is_percent", label: "Percentage" },
  { value: "is_slab", label: "Slab" },
];

const OtherCharge = () => {
  const router = useRouter();
  const params = useParams();
  const [deleteModel, setDeleteModel] = useState(false);
  const [slabModal, setSlabModal] = useState(false);

  const [chargeTypeValue, setChargeTypeValue] = useState("");
  const [editingIndex, setEditingIndex] = useState<number | null>(null); // Track which row is being edited
  const [selectedValue, setSelectedValue] = useState<{
    value: string;
    label: string;
  } | null>(null);
  const [chargeObj, setChargeObj] = useState([
    {
      charge_type: "",
      charge: "",
      minimum: "",
      maximum: "",
      isAdded: false,
    },
  ]);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    control,
    watch,
    formState: { errors, isSubmitting },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } = useForm<any>({
    mode: "all",
    resolver: yupResolver(otherChargeSchema),
  });

  const charge = watch("charge");
  const chargeRateType = watch("charge_rate_type");

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { allData }: any = useAdminGetData({
    URL: "admin_hub/other/charges/wallet/",
    payload: {
      oc_id: params.otherChargeId as string,
    },
  });

  const { allData: hsnData, setSearch } = useAdminGetData({
    URL: "admin_hub/master/hsn-sac/",
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const hsnOption = hsnData?.map((item: any) => ({
    value: item?.hsnsac_id,
    label: item?.hsnsac_code,
  }));

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    if (chargeObj.length === 0) {
      toast.error("Please add at least one charge");
      return;
    }
    if (chargeRateType === "") {
      toast.error("Please select charge rate type");
      return;
    }

    if (chargeObj[0]?.charge_type === "") {
      toast.error("Please select charge type");
      return;
    }

    if (chargeObj[0]?.charge === "") {
      toast.error("Please enter  charge");
      return;
    }

    const formData = new FormData();
    formData.append("oc_id", params.otherChargeId as string);
    formData.append("hsn_code", data.hsn_sac);
    formData.append("charges", JSON.stringify(chargeObj));

    const response = await handleOtherChargeModel(formData);
    if (response?.status === "success") {
      toast.success(response.message);
      reset();
      router.back();
    } else {
      toast.error(response.message);
    }
  };

  const handleAddSlab = () => {
    if (!chargeRateType) {
      toast.error("Please select charge type and rate type");
      return;
    }

    const lastCharge = chargeObj[chargeObj.length - 1];
    if (lastCharge && lastCharge?.isAdded) {
      setChargeObj([
        ...chargeObj,
        {
          charge_type: chargeRateType,
          minimum: "",
          maximum: "",
          charge: "",
          isAdded: false,
        },
      ]);
    } else {
      setChargeObj([
        {
          charge_type: chargeRateType,
          minimum: "",
          maximum: "",
          charge: "",
          isAdded: false,
        },
      ]);
    }

    setSlabModal(!slabModal);
  };

  // Handle editing a row
  const handleEdit = (index: number) => {
    setEditingIndex(index); // Set the index of the row being edited
  };

  // Handle saving edited data
  const handleSave = () => {
    setEditingIndex(null); // Exit edit mode
    // You can add additional logic here to save the changes if needed
  };

  // Handle deleting a row
  const handleDelete = (index: number) => {
    const updatedChargeValue = chargeObj.filter((_, i) => i !== index);
    setChargeObj(updatedChargeValue);
    toast.success("Row deleted successfully");
  };

  // Handle rate type change
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleRateTypeChange = (value: any) => {
    // setChargeObj([
    //   {
    //     charge_type: value.value,
    //     minimum: "",
    //     maximum: "",
    //     charge: "",
    //     isAdded: false,
    //   },
    // ]);
    if (
      allData[0]?.user_charges &&
      allData[0]?.user_charges[0]?.charge_type === value.value
    ) {
      setChargeObj([
        {
          charge_type: value.value,
          minimum: "",
          maximum: "",
          charge: allData[0]?.user_charges[0]?.charge,
          isAdded: false,
        },
      ]);
    } else {
      {
        setChargeObj([
          {
            charge_type: value.value,
            minimum: "",
            maximum: "",
            charge: "",
            isAdded: false,
          },
        ]);
      }
    }
  };
  // Handle rate change
  const handleRateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    if (chargeRateType === "is_percent" && Number(value) > 100) {
      toast.error("Percentage should be less than 100");
      return;
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setChargeObj((prevUsers: any) =>
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      prevUsers.map((user: any) => ({
        ...user,
        charge: value,
      }))
    );
  };

  useEffect(() => {
    if (allData && allData[0]) {
      setValue("hsn_sac", allData[0]?.hsn_sac);
      setValue("oc_name", allData[0]?.oc_name);
      const userCharges = allData[0]?.user_charges;
      if (Array.isArray(userCharges) && userCharges.length > 0) {
        setValue(
          "charge_rate_type",
          userCharges[0]?.isSlab ? "is_slab" : userCharges[0]?.charge_type
        );
        setChargeObj(userCharges);
      }
    }
  }, [allData]);

  useEffect(() => {
    if (charge) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      setChargeObj((prevChargeObj: any) => {
        const newChargeObj = [...prevChargeObj];
        newChargeObj[0].charge = charge;
        return newChargeObj;
      });
    }
  }, [charge]);

  return (
    <div className="w-full h-full">
      <DeleteModel setModel={setDeleteModel} model={deleteModel} />
      {/* <SlabChargeModal
        bannerModel={slabModal}
        setBannerModel={setSlabModal}
        loading={loading}
        setLoading={setLoading}
      /> */}
      {slabModal && (
        <SlabChargeModal
          model={slabModal}
          setModel={setSlabModal}
          setChargeValue={setChargeObj}
          ChargeValue={chargeObj}
          chargeTypeValue={chargeTypeValue}
          setChargeTypeValue={setChargeTypeValue}
        />
      )}
      <form className="h-full w-full" onSubmit={handleSubmit(onSubmit)}>
        <Breadcrumb
          firstLink="Other Charge"
          mainLink="other charge list"
          title="Other Charge"
          cancel={true}
          submitBtn={true}
          isSubmitting={isSubmitting}
          OnCancel={() => {
            router.back();
          }}
        />

        <div className="overflow-auto h-full shadow-inner horizontal-scroll relative p-3">
          <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-x-4">
            {/* <AdminStaticValueShow label="oc name" value={allData[0]?.oc_name} /> */}
            <FormInputText
              inputLable="oc name"
              inputname="oc_name"
              register={register}
              errors={errors}
              mandatory={true}
              disabled
            />
            <FormAdminSelectStateValue
              name="hsn_sac"
              selectLabel="hsn / sac"
              setSelectSearchValue={setSearch}
              options={hsnOption}
              control={control}
              errors={errors}
              mandatory={true}
              selectedValue={selectedValue}
              onChange={(selected: { value: string; label: string }) => {
                setSelectedValue(selected);
              }}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-x-4">
            <FormSelectHandel
              label="Charge Rate Type"
              options={ChargeRateTypeOption}
              placeholder=""
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              handleChange={(value: any) => {
                setValue("charge_rate_type", value.value);
                handleRateTypeChange(value);
              }}
              value={
                chargeRateType
                  ? {
                      label: findLabel(ChargeRateTypeOption, chargeRateType),
                      value: chargeRateType,
                    }
                  : null
              }
              styles={{
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                control: (styles: any) => ({
                  ...styles,
                  borderColor: "#e6e6e6 !important",
                  borderRadius: "5px !important",
                }),
              }}
              mandatory={true}
            />
            {chargeRateType !== "is_slab" ? (
              <FormInputHandel
                label="Charge Rate"
                placeholder="Enter your rate"
                mandatory={true}
                handleChange={handleRateChange}
                value={
                  chargeObj && chargeObj.length > 0
                    ? chargeObj[chargeObj.length - 1]?.charge
                    : ""
                }
              />
            ) : (
              <div className="w-full">
                <button
                  type="button"
                  className="redBtn !w-auto md:mt-[26px]"
                  onClick={() => handleAddSlab()}
                >
                  add slab
                </button>
              </div>
            )}
          </div>
          <div className="mt-3 w-full">
            <table className="w-full border border-lineColor whitespace-nowrap">
              <thead className="w-full bg-TableHeader">
                <tr>
                  <th className="text-font14 text-textColor font-medium uppercase px-3 py-[6px] text-start">
                    rate type
                  </th>
                  {chargeRateType === "is_slab" && (
                    <>
                      <th className="text-font14 text-textColor font-medium uppercase px-3 py-[6px] text-start">
                        Minimum
                      </th>
                      <th className="text-font14 text-textColor font-medium uppercase px-3 py-[6px] text-start">
                        Maximum
                      </th>
                    </>
                  )}
                  <th className="text-font14 text-textColor font-medium uppercase px-3 py-[6px] text-start">
                    {chargeRateType === "is_flat"
                      ? "Flat Rate"
                      : chargeRateType === "is_percent"
                      ? "Percentage Rate"
                      : "Charges From"}
                  </th>
                  <th className="text-font14 text-textColor font-medium uppercase px-3 py-[6px] text-center w-[80px]">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {chargeObj?.map((user, index) => (
                  <tr
                    className="border-collapse hover:bg-grayColor/80 border-b border-lineColor"
                    key={index}
                  >
                    <td className="px-3 py-[5px] whitespace-nowrap text-font14 text-textColor border border-lineColor">
                      {user.charge_type || 0}
                    </td>
                    {chargeRateType === "is_slab" && (
                      <>
                        <td className="px-3 py-[5px] whitespace-nowrap text-font14 text-textColor border border-lineColor">
                          {editingIndex === index ? (
                            <input
                              type="text"
                              value={user.minimum}
                              className="border border-lineColor w-full px-2 py-1 text-font13 font-normal text-textColor focus:outline-0"
                              onChange={(e) =>
                                setChargeObj((prev) =>
                                  prev.map((item, i) =>
                                    i === index
                                      ? { ...item, minimum: e.target.value }
                                      : item
                                  )
                                )
                              }
                            />
                          ) : (
                            user.minimum
                          )}
                        </td>
                        <td className="px-3 py-[5px] whitespace-nowrap text-font14 text-textColor border border-lineColor">
                          {editingIndex === index ? (
                            <input
                              type="text"
                              value={user.maximum}
                              className="border border-lineColor w-full px-2 py-1 text-font13 font-normal text-textColor focus:outline-0"
                              onChange={(e) =>
                                setChargeObj((prev) =>
                                  prev.map((item, i) =>
                                    i === index
                                      ? { ...item, maximum: e.target.value }
                                      : item
                                  )
                                )
                              }
                            />
                          ) : (
                            user.maximum
                          )}
                        </td>
                      </>
                    )}
                    <td className="px-3 py-[5px] whitespace-nowrap text-font14 text-textColor border border-lineColor">
                      {editingIndex === index ? (
                        <input
                          type="text"
                          value={user.charge}
                          className="form-control "
                          onChange={(e) =>
                            setChargeObj((prev) =>
                              prev.map((item, i) =>
                                i === index
                                  ? { ...item, charge: e.target.value }
                                  : item
                              )
                            )
                          }
                        />
                      ) : (
                        user.charge
                      )}
                    </td>

                    <td className="px-3 py-[2px] whitespace-nowrap text-font14 text-textColor border border-lineColor">
                      <div className="flex justify-center items-center gap-1">
                        {editingIndex === index ? (
                          <div
                            className="w-[23px] h-[23px] bg-greenColor border border-greenColor flex items-center justify-center cursor-pointer rounded-[2px]"
                            onClick={() => handleSave()}
                          >
                            <GiCheckMark className="text-white size-3" />
                          </div>
                        ) : (
                          <div
                            className="w-[23px] h-[23px] bg-greenColor border border-greenColor flex items-center justify-center cursor-pointer rounded-[2px]"
                            onClick={() => handleEdit(index)}
                          >
                            <RiEdit2Fill className="text-white size-3" />
                          </div>
                        )}
                        <div
                          className="w-[23px] h-[23px] bg-redColor border border-redColor flex items-center justify-center cursor-pointer rounded-[2px]"
                          onClick={() => handleDelete(index)}
                        >
                          <PiTrashFill className="text-white size-3" />
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
                {/* <tr className="border-collapse hover:bg-grayColor/80 border-b border-lineColor">
                  <td className="px-3 py-[5px] whitespace-nowrap text-font14 text-textColor border border-lineColor">
                    is_flat
                  </td>
                  <td className="px-3 py-[5px] whitespace-nowrap  border border-lineColor">
                    {inputUpdate ? (
                      <input
                        type="text"
                        className="border border-lineColor w-full px-2 py-1 text-font13 font-normal text-textColor focus:outline-0"
                      />
                    ) : (
                      <p className="text-font14 text-textColor">2</p>
                    )}
                  </td>
                  <td className="px-3 py-[2px] whitespace-nowrap text-font14 text-textColor border border-lineColor">
                    <div className="flex items-center justify-center gap-x-3">
                      <div
                        className="w-[23px] h-[23px] bg-greenColor border border-greenColor flex items-center justify-center cursor-pointer rounded-[2px]"
                        onClick={() => setInputUpdate(!inputUpdate)}
                      >
                        {inputUpdate ? (
                          <GiCheckMark className="text-white size-3" />
                        ) : (
                          <RiEdit2Fill className="text-white size-4" />
                        )}
                      </div>
                      <div className="w-[23px] h-[23px] bg-redColor border border-redColor flex items-center justify-center cursor-pointer rounded-[2px]">
                        <PiTrashFill className="text-white size-4" />
                      </div>
                    </div>
                  </td>
                </tr> */}
              </tbody>
            </table>
          </div>
        </div>
      </form>
    </div>
  );
};

export default OtherCharge;
