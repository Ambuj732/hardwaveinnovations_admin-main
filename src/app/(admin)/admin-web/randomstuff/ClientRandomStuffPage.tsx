"use client";
import { handleRandomstuffSubmit } from "@/apis/adminApis/web/RandomstuffApis";
import Breadcrumb from "@/component/global/Breadcrumb";
import Tabs from "@/component/Tabs";
import { yupResolver } from "@hookform/resolvers/yup";
import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";
import { Control, FieldValues, SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as yup from "yup";

const TextEditor = dynamic(
  () => import("@/app/(admin)/_AdminComponent/TextEditor"),
  {
    ssr: false,
  }
);
const tab = [
  { id: 1, tb: "Privacy Policy", setValue: "Privacy policy" },
  { id: 2, tb: "Terms & Conditions", setValue: "Terms & Conditions" },
  { id: 3, tb: "Refund & Cancellation", setValue: "Refund & Cancellation" },
];
interface schematype {
  random_privacy_policy?: yup.Maybe<string>;
  random_terms_conditions?: yup.Maybe<string>;
  random_return_cancellation?: yup.Maybe<string>;
}

const randomStuffSchema: yup.ObjectSchema<schematype> = yup.object().shape({
  random_privacy_policy: yup.string().notRequired().optional(),
  random_terms_conditions: yup.string().notRequired().optional(),
  random_return_cancellation: yup.string().notRequired().optional(),
});

type RandomStuffData = {
  data?: {
    results?: Array<{
      random_privacy_policy?: string;
      random_terms_conditions?: string;
      random_return_cancellation?: string;
    }>;
  };
};

const ClientRandomStuffPage = ({ getData }: { getData: RandomStuffData }) => {
  const [randomStuff, setRandomStuff] = React.useState("Privacy policy");

  const {
    control,
    handleSubmit,
    setValue,
    // getValues,
    formState: { errors, isSubmitting },
  } = useForm<schematype>({
    mode: "all",
    resolver: yupResolver(randomStuffSchema),
  });

    const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const fieldsToCheck = [
      "random_privacy_policy",
      "random_terms_conditions",
      "random_return_cancellation",
    ];

    for (const field of fieldsToCheck) {
      if (
        data[field] === "<p><br></p>" ||
        data[field] === "<h5><br></h5>" ||
        data[field] === ""
      ) {
        const fieldName = field.replace(/_desc$/, "").replace(/_/g, " ");
        toast.error(`${fieldName} cannot be empty.`);
        return;
      }
    }

    const formData = new FormData();
    formData.append("random_privacy_policy", data.random_privacy_policy);
    formData.append("random_terms_conditions", data.random_terms_conditions);
    formData.append(
      "random_return_cancellation",
      data.random_return_cancellation
    );
    const response = await handleRandomstuffSubmit(formData);

    if (response?.status === "success") {
      toast.success(response?.message || "Random Stuff Updated Successfully");
    } else {
      toast.error("couldn't update Random Stuff");
    }
  };

  useEffect(() => {
    if (getData) {
      setValue(
        "random_privacy_policy",
        getData?.data?.results?.[0]?.random_privacy_policy || ""
      );
      setValue(
        "random_terms_conditions",
        getData?.data?.results?.[0]?.random_terms_conditions || ""
      );
      setValue(
        "random_return_cancellation",
        getData?.data?.results?.[0]?.random_return_cancellation || ""
      );
    }
  }, [getData]);

  return (
    <div className="w-full h-full">
      <form onSubmit={handleSubmit(onSubmit)}>
        <Breadcrumb
          firstLink="Web"
          secondLink="Random Stuff"
          mainLink={randomStuff}
          title="Random Stuff"
          submitBtn={true}
          // cancel={true}
          isSubmitting={isSubmitting}
        />
        <Tabs setAboutTab={setRandomStuff} aboutTab={randomStuff} array={tab} />
        {/* Privacy policy */}
        {randomStuff === "Privacy policy" && (
          <div className="w-full overflow-auto horizontal-scroll  h-[calc(100%-94px)]">
            <div className="px-4 py-2 w-full">
              <p className="text-font14 mb-2 font-medium text-textColor capitalize">
                Privacy policy
              </p>
              <TextEditor
                editorName={"random_privacy_policy"}
                style="w-full h-auto"
                errors={errors}
                control={control as unknown as Control<FieldValues>}
              />
            </div>
          </div>
        )}
        {/* Terms & Conditions */}
        {randomStuff === "Terms & Conditions" && (
          <div className="w-full overflow-auto horizontal-scroll  h-[calc(100%-94px)]">
            <div className="px-4 py-2 w-full">
              <p className="text-font14 mb-2 font-medium text-textColor capitalize">
                Terms & Conditions
              </p>
              <TextEditor
                editorName={"random_terms_conditions"}
                style="w-full h-auto"
                errors={errors}
                control={control as unknown as Control<FieldValues>}
              />
            </div>
          </div>
        )}
        {/* Refund & Cancellation */}
        {randomStuff === "Refund & Cancellation" && (
          <div className="w-full overflow-auto horizontal-scroll  h-[calc(100%-94px)]">
            <div className="px-4 py-2 w-full">
              <p className="text-font14 mb-2 font-medium text-textColor capitalize">
                Refund & Cancellation
              </p>
              <TextEditor
                editorName={"random_return_cancellation"}
                style="w-full h-auto"
                errors={errors}
                control={control as unknown as Control<FieldValues>}
              />
            </div>
          </div>
        )}{" "}
      </form>
    </div>
  );
};

export default ClientRandomStuffPage;
