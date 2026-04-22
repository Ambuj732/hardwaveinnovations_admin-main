"use client";
import { handleProductListAdd } from "@/apis/adminApis/device/Productcategory";
import FormAdminSelectStateValue from "@/app/(admin)/_AdminComponent/admin_forminputs/FormAdminSelectStateValue";
import FormInputText from "@/app/(admin)/_AdminComponent/admin_forminputs/FormInputText";
import FormNumber from "@/app/(admin)/_AdminComponent/admin_forminputs/FormNumber";
import FormTextEditor from "@/app/(admin)/_AdminComponent/admin_forminputs/FormTextEditor";
import FormInputFile from "@/app/(withoutLayout)/_logincomponents/inputfields/FormInputFile";
import InputFile from "@/component/FormField/InputFile";
import InputTable from "@/component/FormField/InputTable";
import SelectInput from "@/component/FormField/SelectInput";
// import TextEditor from "@/component/FormField/TextEditor";
import Breadcrumb from "@/component/global/Breadcrumb";
import DeleteModel from "@/component/global/DeleteModel";
import TableLayout from "@/component/global/TableLayout";
import useAdminGetData from "@/hooks/AdminHooks/useAdminGetData";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";

interface productListType {
  product_category: number;
  brand_name: string;
  model_name: string;
  price: string;
  quantity: string;
  description: string;
  model_number: string;
  product_img?: yup.Maybe<FileList>;
}

const MAX_UPLOAD_SIZE = 1024 * 1024 * 3;
const productlist: yup.ObjectSchema<productListType> = yup.object().shape({
  product_category: yup
    .number()
    .min(1, "Category must be provided")
    .required("Category must be provided"),
  brand_name: yup.string().required("Brand must be provided"),
  model_name: yup.string().required("Title must be provided"),
  // date: yup.string().required("Date must be provided"),
  price: yup.string().required("Price must be provided"),
  quantity: yup.string().required("Quantity must be provided"),
  description: yup.string().required("Description must be provided"),
  model_number: yup.string().required("Model number must be provided"),
  product_img: yup
    .mixed<FileList>()
    .test(
      "fileSize",
      "File size must be less than 10MB",
      (file) => !file || (file && file[0] && file[0].size <= MAX_UPLOAD_SIZE)
    )
    .optional(),
});
type Inputs = yup.InferType<typeof productlist>;

const Page = () => {
  const router = useRouter();
  const [selectedValue, setSelectedValue] = useState<{
    value: string;
    label: string;
  } | null>(null);

  const { allData: categorydata, setSearch } = useAdminGetData({
    URL: "admin_hub/device-category/",
  });

  const categoryOption = categorydata?.map(
    (item: { name: string; dc_id: string }) => ({
      label: item.name,
      value: item.dc_id,
    })
  );

  const {
    setValue,
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>({
    mode: "all",
    resolver: yupResolver(productlist),
  });

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    // const images = data.product_img;
    const formData = new FormData();
    formData.append("brand_name", data.brand_name);
    // formData.append("date", data.date);
    formData.append("description", data.description);
    formData.append("model_name", data.model_name);
    formData.append("model_number", data.model_number);
    formData.append("price", data.price);
    formData.append("category_id", `${data.product_category}`);
    formData.append("stock_quantity", data.quantity);
    // images?.forEach((image: any, index: number) => {
    //   formData.append(`product_img_${index}`, image);
    // });

    // for (let i = 0; i < data.product_img?.length; i++) {
    formData.append(`product_image`, data.product_img[0]);
    // }

    const response = await handleProductListAdd(formData);

    if (response?.status === "success") {
      toast.success("product Created Successfully");
      router.push("/admin-devicebooking/product");
      reset();
    } else {
      toast.error(response?.message || "couldn't create product.");
    }
  };

  return (
    <div className="w-full h-full">
      <form className="h-full w-full" onSubmit={handleSubmit(onSubmit)}>
        <Breadcrumb
          firstLink="device booking"
          mainLink="create product"
          title="create product"
          submitBtn={true}
          cancel={true}
          OnCancel={() => router.back()}
          isSubmitting={isSubmitting}
        />{" "}
        <div>
          <div className="px-4 mb-3">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4">
              <FormAdminSelectStateValue
                selectLabel="category"
                options={categoryOption}
                name="product_category"
                setSelectSearchValue={setSearch}
                setValue={setValue}
                control={control}
                errors={errors}
                mandatory={true}
                selectedValue={selectedValue}
                onChange={(selected) => {
                  setSelectedValue(selected);
                }}
              />
              <FormInputText
                inputLable="brand name"
                inputname="brand_name"
                inputplaceholder="enter Brand Name"
                register={register}
                errors={errors}
                mandatory={true}
              />
              <FormInputText
                inputLable="model name"
                inputname="model_name"
                inputplaceholder="enter Model Name"
                register={register}
                errors={errors}
                mandatory={true}
              />
              {/* <FrominputDate
                        dateLabel="date"
                        dateName="date"
                        dateplaceholder="enter Date"
                        control={control}
                        errors={errors}
                        mandatory={true}
                      /> */}
              <FormNumber
                inputLable="price"
                inputname="price"
                inputplaceholder="enter Price"
                register={register}
                errors={errors}
                mandatory={true}
              />
              <FormNumber
                inputLable="quantity"
                inputname="quantity"
                inputplaceholder="enter Quantity"
                register={register}
                errors={errors}
                mandatory={true}
              />
              <FormInputText
                inputLable="model number"
                inputname="model_number"
                register={register}
                errors={errors}
                mandatory={true}
              />
            </div>
            <FormTextEditor
              style="w-full h-auto"
              errors={errors}
              editorLabel="Discreption"
              editorName="description"
              control={control}
              mandatory={false}
            />
            <div className="grid md:grid-cols-2 xl:grid-cols-4 lg:grid-cols-3 gap-x-4">
              <FormInputFile
                label="Product images"
                register={register}
                errors={errors}
                InputName="product_img"
                mandatory={true}
              />
            </div>
          </div>
        </div>
        {/* <TableLayout ClassName="!h-[calc(100%-45px)]">
          <div className="overflow-auto h-full  horizontal-scroll relative">
            <div className="h-full w-full p-3">
              <div className="grid md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-x-3">
                <SelectInput
                  option={categoryOption}
                  label="category"
                  placeholder="Select Category"
                  InputName="bannerType"
                  mandatory={true}
                />
                <InputTable
                  label="brand name"
                  type="text"
                  placeholder="enter brand name"
                  mandatory={true}
                />
                <InputTable
                  label="model name"
                  type="text"
                  placeholder="enter model name"
                  mandatory={true}
                />
                <InputTable
                  label="price"
                  type="number"
                  placeholder="enter price"
                  mandatory={true}
                />
                <InputTable
                  label="quantity"
                  type="number"
                  placeholder="enter quantity"
                  mandatory={true}
                />
                <InputTable
                  label="model number"
                  type="number"
                  placeholder="enter model number"
                  mandatory={true}
                />
              </div>
              <div className="w-full mb-4">
                <p className="text-font14 text-textColor mb-1 capitalize">
                  Discreption
                  <span className="text-redColor text-font14 ms-[2px]">*</span>
                </p>
                {/* <TextEditor
                  value={value}
                  setValue={setValue}
                  style="w-full h-auto"
                /> *
              </div>
              <div className="grid md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-x-3">
                <InputFile
                  type="file"
                  label="Product images"
                  mandatory={true}
                />
              </div>
            </div>
          </div>
        </TableLayout> */}
      </form>
    </div>
  );
};

export default Page;
