"use client";
import { handleUpdateContactSubmit } from "@/apis/adminApis/web/EnquiryUpdate";
import SelectInput from "@/app/(admin)/_AdminComponent/admin_forminputs/SelectInput";
import Breadcrumb from "@/component/global/Breadcrumb";
import useAdminGetData from "@/hooks/AdminHooks/useAdminGetData";
import { yupResolver } from "@hookform/resolvers/yup";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";

const contactEnquirySchema = yup.object().shape({
  status: yup.string().required("please select contact status"),
});

const ceOptions = [
  { value: "NEW", label: "NEW" },
  { value: "PROCESSING", label: "PROCESSING" },
  { value: "RESOLVED", label: "RESOLVED" },
];
const Page = () => {
  const params = useParams();
  const router = useRouter();
  const contactId = params.contactId as string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { allData: ContactEnquiry }: any = useAdminGetData({
    URL: "admin_web/contact/enquiry/",
    payload: {
      contact_enquiry_id: contactId,
    },
  });

  const {
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    setValue,
  } = useForm<{ status: string }>({
    resolver: yupResolver(contactEnquirySchema),
  });

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const formData = new FormData();
    formData.append("id", `${contactId}`);
    formData.append("status", data.status);
    const result = await handleUpdateContactSubmit(formData);
    if (result?.status === "success") {
      toast.success(result?.message);
      router.push("/admin-web/contact");
    } else {
      toast.error(`${result?.message}`);
    }
  };

  useEffect(() => {
    if (ContactEnquiry?.length > 0) {
      setValue("status", ContactEnquiry[0]?.status);
    }
  }, [ContactEnquiry]);

  return (
    <div className="w-full h-full">
      <form className="h-full w-full" onSubmit={handleSubmit(onSubmit)}>
        <Breadcrumb
          title="Contact Enquiry"
          firstLink="Web"
          mainLink="contact details"
          cancel={true}
          submitBtn={true}
          isSubmitting={isSubmitting}
          OnCancel={() => router.push("../contact")}
        />

        <div className="overflow-auto h-[calc(100%-59px)] shadow-inner horizontal-scroll relative">
          <div className="grid grid-cols-12 h-full">
            <div className="col-span-full md:col-span-5 xl:col-span-3">
              <div className="h-full border-e border-lineColor  w-full px-3 py-3">
                <h3 className="text-textColor capitalize text-font16 md:text-font20 font-semibold mb-3">
                  Enquiry Information
                </h3>
                <div className="w-full mb-4">
                  <p className="text-font14 text-textColor font-normal mb-1">
                    Name
                  </p>
                  <h5 className="text-[17px] text-textColor font-medium">
                    {ContactEnquiry[0]?.name || "Amar H. Shah"}
                  </h5>
                </div>
                <div className="w-full mb-4">
                  <p className="text-font14 text-textColor font-normal mb-1">
                    Contact Number
                  </p>
                  <h5 className="text-[17px] text-textColor font-medium">
                    {ContactEnquiry[0]?.contact_number || "+91 895 958 5689"}
                  </h5>
                </div>
                <div className="w-full mb-4">
                  <p className="text-font14 text-textColor font-normal mb-1">
                    Email ID
                  </p>
                  <h5 className="text-[17px] text-textColor font-medium">
                    {ContactEnquiry[0]?.email || "Abc@gmail.com"}
                  </h5>
                </div>
                <div className="w-full mb-4">
                  <p className="text-font14 text-textColor font-normal mb-1">
                    Date
                  </p>
                  <h5 className="text-[17px] text-textColor font-medium">
                    {ContactEnquiry[0]?.created_at || ""}
                  </h5>
                </div>

                <SelectInput
                  option={ceOptions}
                  label="Status"
                  placeholder="Select Status Type"
                  InputName="status"
                  errors={errors}
                  touched={true}
                  control={control}
                  mandatory
                />
              </div>
            </div>
            <div className="col-span-full md:col-span-7 xl:col-span-9 ">
              <div className="h-full w-full border-t md:border-t-0  border-lineColor ">
                <div className="border-b border-lineColor w-full px-3 py-3">
                  <p className="text-font14 font-normal text-textColor">
                    Enquiry Subject
                  </p>
                  <h5 className="text-font16 md:text-font18 font-medium text-textColor">
                    {ContactEnquiry[0]?.subject ||
                      "A great description is unique and relatable."}
                  </h5>
                </div>
                <div className="w-full px-3 py-3">
                  <p className="text-font14 font-normal text-textColor mb-2">
                    Enquiry message
                  </p>
                  <p className="text-font15 font-normal leading-[24px] text-textColor text-justify mb-2">
                    {ContactEnquiry[0]?.message ||
                      "Usually, a dashboard is intended to convey different, but related information in an easy-to-digest form. And oftentimes, this includes things like key performance indicators (KPI)s or other important business metrics that stakeholders need to see and understand at a glance."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Page;
