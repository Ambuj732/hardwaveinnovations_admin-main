"use client";
import FormInputText from "@/app/(admin)/_AdminComponent/admin_forminputs/FormInputText";
import InputTable from "@/app/(admin)/_AdminComponent/admin_forminputs/InputTable";
import SelectInput from "@/app/(admin)/_AdminComponent/admin_forminputs/SelectInput";
import AdminStaticValueShow from "@/app/(admin)/_AdminComponent/AdminStaticValueShow";
import useAdminGetDataForSelect from "@/hooks/AdminHooks/useAdminGetDataForSelect";
import { useFormContext } from "react-hook-form";
import { PiClipboardTextFill } from "react-icons/pi";

const WalletRetailerOption = [
  { value: "main_wallet", label: "main wallet" },
  { value: "commission_wallet", label: "commission wallet" },
  { value: "cashin_wallet", label: "cashin wallet" },
  { value: "pg_wallet", label: "pg wallet" },
];

const chargeRateTypeOption = [
  { value: "is_flat", label: "Fixed" },
  { value: "is_percent", label: "Percentage" },
  { value: "slabwise", label: "Slab wise" },
];

// Define the structure of identifier_json
interface IdentifierJson {
  ss_name?: string; // '?' makes it optional
}

// Define each item in updateServiceProviderData array
interface ServiceProviderDataItem {
  identifier_json?: IdentifierJson; // '?' means this property can be missing
  [key: string]: string | unknown; // allow other dynamic keys if needed
}

const ServiceForm = ({
  updateServiceProviderData,
  subService,
  isPremium,
  viewCharge,
  setViewCharge,
  isSubService,
  chargeRateType,
  handleAddSlab,
}: {
  updateServiceProviderData: ServiceProviderDataItem[];
  subService: boolean;
  isPremium: boolean;
  setModel: React.Dispatch<React.SetStateAction<boolean>>;
  model: boolean;
  setViewCharge: React.Dispatch<React.SetStateAction<boolean>>;
  viewCharge: boolean;
  isSubService?: boolean;
  chargeRateType?: string;
  handleAddSlab?: () => void;
}) => {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext();

  const { allData: hsnOption, setSelectSearchValue } = useAdminGetDataForSelect(
    {
      URL: "admin_hub/master/hsn-sac/",
      label: "hsnsac_code",
      label2: "tax_rate",
      value: "hsnsac_id",
    }
  );
  const handleAdminCharge = () => {
    setViewCharge(!viewCharge);
  };
  return (
    <>
      <div className="w-full p-3">
        <div className="grid md:grid-cols-3 xl:grid-cols-4 gap-x-4">
          {/* <InputTable
            type="text"
            label="Service Name"
            value={updateServiceProviderData[0]?.service_name as string}
            InputName="service_name"
            errors={errors}
            touched={true}
            register={register}
            disabled={true}
            mandatory
          />
          <InputTable
            type="text"
            label="Service provider name"
            value={updateServiceProviderData[0]?.provider_name as string}
            InputName="provider_name"
            errors={errors}
            touched={true}
            register={register}
            disabled={true}
            mandatory
          /> */}
          <AdminStaticValueShow
            label="Service name"
            value={updateServiceProviderData[0]?.service_name as string}
            mandatory
          />
          <AdminStaticValueShow
            label="Service provider name"
            value={updateServiceProviderData[0]?.provider_name as string}
            mandatory
          />
          {updateServiceProviderData[0]?.identifier_json?.ss_name && (
            <AdminStaticValueShow
              label="Identifier id"
              value={
                updateServiceProviderData[0]?.identifier_json?.ss_name as string
              }
              mandatory
            />
          )}
          {isPremium && (
            <FormInputText
              inputLable="Hours"
              inputname="hours"
              register={register}
              errors={errors}
              mandatory={false}
            />
          )}
          {!subService && (
            <>
              <InputTable
                type="text"
                label="Label"
                InputName="provider_label"
                placeholder="enter label"
                errors={errors}
                touched={true}
                register={register}
                mandatory={false}
              />
              <SelectInput
                option={hsnOption}
                label="hsn"
                InputName="hsn_sac"
                errors={errors}
                touched={true}
                control={control}
                mandatory={true}
              />
              <InputTable
                type="text"
                label="TDS rate (%)"
                InputName="tds_rate"
                placeholder="enter tds rate"
                errors={errors}
                touched={true}
                register={register}
                mandatory={false}
              />
              <SelectInput
                option={WalletRetailerOption}
                label="wallet type"
                InputName="wallet_type"
                errors={errors}
                touched={true}
                control={control}
                mandatory={true}
              />
            </>
          )}
          {/* <InputTable
              label="Service name"
              InputName="service_name"
              placeholder="enter Service name"
            />
            <InputTable
              label="service provider name"
              InputName="service_name"
              placeholder="enter service provider name"
            />
            <InputTable
              label="Label"
              InputName="label"
              placeholder="enter service Label"
            />
            <InputTable
              label="hsn "
              InputName="hsn "
              placeholder="enter hsn "
              mandatory={true}
            />
            <InputTable
              label="TDS rate (%)"
              InputName="rate"
              placeholder="enter TDS rate (%) "
            /> */}

          {/* <InputCheckBox checkLabel="include the admin changes" /> */}
          {!isSubService && (
            <>
              <SelectInput
                option={chargeRateTypeOption}
                label="Charge Rate Type"
                InputName="chargeRate_type"
                control={control}
                errors={errors}
                touched={true}
                mandatory={true}
              />
              {chargeRateType === "slabwise" && (
                <div className="w-full mb-4 md:mt-[28px]">
                  <button
                    type="button"
                    className="redBtn !w-auto"
                    onClick={handleAddSlab}
                  >
                    add slab
                  </button>
                </div>
              )}
            </>
          )}

          <div className="lg:col-start-4">
            <div className="w-full mb-4 lg:mt-[26px] flex lg:justify-end">
              <div
                onClick={handleAdminCharge}
                className="cursor-pointer max-w-[210px] w-full border border-redColor py-[8px] rounded-[5px] px-3 text-redColor bg-white hover:bg-textColor hover:text-white hover:border-textColor transition-all duration-300 ease-in text-font15 uppercase flex items-center gap-x-2"
              >
                View Admin Charge <PiClipboardTextFill className="size-5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ServiceForm;
