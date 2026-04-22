"use client";
import { handleServiceProviderUpdate } from "@/apis/adminApis/services/Service_providerApis";
import TableLayout from "@/component/global/TableLayout";
import useAdminGetData from "@/hooks/AdminHooks/useAdminGetData";
import { yupResolver } from "@hookform/resolvers/yup";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  FieldValues,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import toast from "react-hot-toast";
import { useLocalStorage } from "usehooks-ts";
import * as yup from "yup";
import AdminChargeModal from "./AdminChargeModal";
import ServiceBreadcrumb from "./ServiceBreadcrumb";
import ServiceForm from "./ServiceForm";
import ServiceTable from "./ServiceTable";
import SlabModal from "./SlabModal";

const serviceProviderSchema = (
  isSubService: boolean,
  subService: boolean,
  isPremium: boolean
) =>
  yup.object().shape({
    provider_label: yup.string().notRequired(),
    hsn_sac: subService
      ? yup.string().notRequired()
      : yup.string().required("HSN/SAC code is required"),
    tds_rate: subService
      ? yup.string().notRequired()
      : yup
          .string()
          .required("TDS rate must be provided")
          .matches(
            /^(100(\.0{1,2})?|[1-9]?\d(\.\d{1,2})?)$/,
            "TDS rate must be a valid percentage"
          ),
    chargeRate_type: isSubService
      ? yup.string().notRequired()
      : yup.string().required("Charge rate type is required"),
    chargeRate: isSubService ? yup.string().notRequired() : yup.string(),
    wallet_type: subService
      ? yup.string().notRequired()
      : yup.string().required("Wallet type is required"),
    hours: isPremium
      ? yup
          .string()
          .required("Hours is required")
          .matches(/^\d+$/, "Hours must be a number")
          .test(
            "is-between-0-and-24",
            "Hours must be between 0 and 24",
            (value) => {
              if (!value) return false;
              const num = Number(value);
              return num >= 0 && num <= 24;
            }
          )
      : yup.string().notRequired(),
  });

const Page = () => {
  const params = useParams();
  const router = useRouter();
  const [subService, {}, removeSubService] = useLocalStorage(
    "subService",
    false
  );
  const [identifierId, {}, removeIdentifierId] = useLocalStorage(
    "identifierId",
    ""
  );

  const [addSlabModel, setAddSlabModel] = useState(false);
  const [isSubService, setIsSubService] = useState(false);
  const [viewCharge, setViewCharge] = useState(false);
  const [isPremium, setIsPremium] = useState(false);

  const [chargeValue, setChargeValue] = useState([
    {
      rate_type: "",
      minimum: "0",
      maximum: "0",
      rate: "0",
      isAdded: false,
    },
  ]);

  const [slabGroups, setSlabGroups] = useState<
    {
      regular_rate: number;
      premium_rate: number;
      rate_type: string;
      minimum: string;
      maximum: string;
      rate: string;
      isAdded: boolean;
      charge_type?: string;
      commission_type?: string;
      effective_wallet?: string;
      dh_id?: string;
      name: string;
      hours?: string;
    }[][]
  >([]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const method = useForm<any>({
    mode: "all",
    resolver: yupResolver(
      serviceProviderSchema(isSubService, subService, isPremium)
    ),
  });
  const {
    handleSubmit,
    control,
    watch,
    resetField,
    setValue,
    formState: { errors, isSubmitting },
  } = method;

  const chargeRateType = watch("chargeRate_type");
  const chargeRate = watch("chargeRate");
  const hours = watch("hours");

  const isInitialMount = useRef(true);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { allData: updateServiceProviderData }: any = useAdminGetData({
    URL: subService
      ? "admin_hub/master/sub/service-provider/"
      : "admin_hub/master/service-provider/",
    payload: {
      sp_id: params.service_providers_update as string,
      identifier_id: identifierId,
    },
  });

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    if (!isSubService) {
      if (slabGroups.length < 1) {
        toast.error("Please add commission");
        return;
      }
    }

    if (slabGroups && slabGroups.length > 0) {
      for (const group of slabGroups) {
        for (const item of group) {
          if (Number(item.rate) < 0 && !isPremium) {
            toast.error(`${item.name} rate is required`);
            return;
          }
          if (Number(item.regular_rate) < 0 && isPremium) {
            toast.error(`${item.name} regular rate is required`);
            return;
          }

          if (Number(item.premium_rate) < 0 && isPremium) {
            toast.error(`${item.name} premium rate is required`);
            return;
          }

          if (!item.charge_type) {
            toast.error(
              `${item.name} charge type is required ${
                Number(item.minimum) > 0 ? "minimum" : "maximum"
              }`
            );
            return;
          }
          if (!item.commission_type && item.charge_type !== "DR") {
            toast.error(`${item.name} commission type is required`);
            return;
          }
          if (!item.effective_wallet) {
            toast.error(`${item.name} effective wallet is required`);
            return;
          }
        }
      }
    }

    const formData = new FormData();
    formData.append("sp_id", `${params.service_providers_update}`);
    formData.append("label", data.provider_label);
    formData.append("hsn_sac", `${data.hsn_sac}`);
    formData.append("tds_rate", `${data.tds_rate}`);
    formData.append("wallet_type", `${data.wallet_type}`);
    if (!isSubService) {
      formData.append("global_commission", JSON.stringify(slabGroups));
    }
    formData.append("identifier_id", identifierId);
    formData.append("charge_value", JSON.stringify(chargeValue));

    const response = await handleServiceProviderUpdate(formData);

    if (response.status === "success") {
      toast.success(response.message);
      // router.push("/admin-services/service_providers");
      router.back();
      removeSubService();
      removeIdentifierId();
    } else {
      toast.error(response.message);
    }
  };

  const handleAddSlab = () => {
    if (!chargeRateType) {
      toast.error("Please select charge type and rate type");
      return;
    }

    const lastCharge = chargeValue[chargeValue.length - 1];
    if (lastCharge && lastCharge?.isAdded) {
      setChargeValue([
        ...chargeValue,
        {
          rate_type: chargeRateType,
          minimum: "",
          maximum: "",
          rate: chargeRate,
          isAdded: false,
        },
      ]);
    } else {
      setChargeValue([
        {
          rate_type: chargeRateType,
          minimum: "",
          maximum: "",
          rate: chargeRate,
          isAdded: false,
        },
      ]);
    }

    setAddSlabModel(!addSlabModel);
  };

  useEffect(() => {
    if (chargeRateType === "is_percent") {
      if (Number(chargeRate) > 100) {
        toast.error("Charge rate cannot be greater than 100");
        return;
      }
    } else {
      setChargeValue((prev) => {
        return prev.map((item) => {
          return {
            ...item,
            rate: String(chargeRate),
          };
        });
      });
    }
  }, [chargeRate]);

  useEffect(() => {
    if (
      updateServiceProviderData &&
      updateServiceProviderData.length > 0 &&
      updateServiceProviderData[0].global_commission.length > 0 &&
      isInitialMount.current
    ) {
      isInitialMount.current = false;
      return;
    }

    if (chargeRateType) {
      resetField("chargeRate");

      if (chargeRateType !== "slabwise") {
        setChargeValue([
          {
            rate_type: chargeRateType,
            minimum: "0",
            maximum: "0",
            rate: "0",
            isAdded: false,
          },
        ]);
        setSlabGroups([
          [
            {
              regular_rate: 0,
              premium_rate: 0,
              minimum: "0",
              maximum: "0",
              rate_type: "",
              rate: "0",
              isAdded: false,
              charge_type: "",
              commission_type: "",
              effective_wallet: "",
              dh_id: "1",
              name: "SUPER DISTRIBUTOR",
            },
            {
              regular_rate: 0,
              premium_rate: 0,
              minimum: "0",
              maximum: "0",
              rate_type: "",
              rate: "0",
              isAdded: false,
              charge_type: "",
              commission_type: "",
              effective_wallet: "",
              dh_id: "2",
              name: "MASTER DISTRIBUTOR",
            },
            {
              regular_rate: 0,
              premium_rate: 0,
              minimum: "0",
              maximum: "0",
              rate_type: "",
              rate: "0",
              isAdded: false,
              charge_type: "",
              commission_type: "",
              effective_wallet: "",
              dh_id: "3",
              name: "DISTRIBUTOR",
            },
            {
              regular_rate: 0,
              premium_rate: 0,
              minimum: "0",
              maximum: "0",
              rate_type: "",
              rate: "0",
              isAdded: false,
              charge_type: "",
              commission_type: "",
              effective_wallet: "",
              dh_id: "0",
              name: "RETAILER",
            },
          ],
        ]);
      } else {
        setChargeValue([
          {
            rate_type: "",
            minimum: "0",
            maximum: "0",
            rate: "0",
            isAdded: false,
          },
        ]);
        setSlabGroups([]);
      }
    }
  }, [chargeRateType]);

  useEffect(() => {
    if (updateServiceProviderData && updateServiceProviderData?.length > 0) {
      if (updateServiceProviderData[0]?.sub_service_provider?.length > 0) {
        setIsSubService(true);
      }
    }
    if (
      updateServiceProviderData &&
      updateServiceProviderData[0]?.is_premium === true
    ) {
      setIsPremium(true);
    }
    if (
      updateServiceProviderData &&
      updateServiceProviderData.length > 0 &&
      updateServiceProviderData[0].global_commission.length > 0
    ) {
      setValue(
        "provider_label",
        updateServiceProviderData
          ? (updateServiceProviderData[0]
              ?.provider_label as unknown as string[])
          : ""
      );
      setValue(
        "hsn_sac",
        updateServiceProviderData
          ? (updateServiceProviderData[0]?.hsn_sac as unknown as string[])
          : ""
      );
      setValue(
        "tds_rate",
        updateServiceProviderData
          ? (updateServiceProviderData[0]?.tds_rate as unknown as string[])
          : ""
      );
      setValue(
        "wallet_type",
        updateServiceProviderData
          ? (updateServiceProviderData[0]?.wallet_type as unknown as string[])
          : ""
      );

      if (
        updateServiceProviderData &&
        updateServiceProviderData?.length > 0 &&
        updateServiceProviderData[0]?.charge_value?.length > 0
      ) {
        setValue(
          "chargeRate_type",
          updateServiceProviderData[0]?.charge_value[0]?.isSlab
            ? "slabwise"
            : updateServiceProviderData[0]?.charge_value[0]?.rate_type
        );
      }

      setChargeValue(
        updateServiceProviderData && updateServiceProviderData[0]
          ? updateServiceProviderData[0]?.charge_value
          : []
      );

      setSlabGroups(
        updateServiceProviderData && updateServiceProviderData[0]
          ? updateServiceProviderData[0]?.global_commission
          : []
      );
    } else {
      setValue(
        "provider_label",
        updateServiceProviderData
          ? (updateServiceProviderData[0]
              ?.provider_label as unknown as string[])
          : ""
      );
      setValue(
        "hsn_sac",
        updateServiceProviderData
          ? (updateServiceProviderData[0]?.hsn_sac as unknown as string[])
          : ""
      );
      setValue(
        "tds_rate",
        updateServiceProviderData
          ? (updateServiceProviderData[0]?.tds_rate as unknown as string[])
          : ""
      );
      setValue(
        "wallet_type",
        updateServiceProviderData
          ? (updateServiceProviderData[0]?.wallet_type as unknown as string[])
          : ""
      );
    }
  }, [updateServiceProviderData]);

  return (
    <div className="w-full h-full">
      <TableLayout ClassName="!h-[calc(100%)] w-full horizontal-scroll ">
        <FormProvider {...method}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <ServiceBreadcrumb
            handleCancel={()=>{
              router.back()
            }}
            // adminButton={true}
            // handleAdminCharge={() => {
            //   setViewCharge(!viewCharge);
            // }}
            />
            {addSlabModel && (
              <SlabModal
                model={addSlabModel}
                setModel={setAddSlabModel}
                ChargeValue={chargeValue}
                setChargeValue={setChargeValue}
                setSlabGroups={setSlabGroups}
              />
            )}
            {viewCharge && (
              <AdminChargeModal
                rateType={chargeRateType}
                model={viewCharge}
                setModel={setViewCharge}
              />
            )}
            <ServiceForm
              model={addSlabModel}
              setModel={setAddSlabModel}
              updateServiceProviderData={updateServiceProviderData}
              subService={subService}
              isPremium={isPremium}
              viewCharge={viewCharge}
              setViewCharge={setViewCharge}
              isSubService={isSubService}
              chargeRateType={chargeRateType}
              handleAddSlab={handleAddSlab}
            />
          </form>
        </FormProvider>
        {!isSubService && chargeRateType && (
          <ServiceTable
            chargeValue={chargeValue}
            setChargeValue={setChargeValue}
            slabGroups={slabGroups}
            setSlabGroups={setSlabGroups}
            isPremium={isPremium}
            hours={hours}
          />
        )}
      </TableLayout>
    </div>
  );
};

export default Page;
