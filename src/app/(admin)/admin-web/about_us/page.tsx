"use client";
import Breadcrumb from "@/component/global/Breadcrumb";
import useAdminAllGetData from "@/hooks/AdminHooks/useAdminAllGetData";
import imagePreview from "@/img/about.png";
import Image from "next/image";
import { useRouter } from "next/navigation";
import NoData from "../../_AdminComponent/adminLayout/nodata/NoData";
import MainLoader from "@/component/global/MainLoader";

interface AboutUsData extends Record<string, unknown> {
  results: Array<{
    about_title?: string;
    about_description?: string;
    home_page_image?: string;
    about_us_image?: string;
  }>;
}

const Page = () => {
  const router = useRouter();

  const { allData, loading } = useAdminAllGetData<AboutUsData>({
    URL: "admin_web/aboutus/",
  });

  if (loading) {
    return <MainLoader />;
  }

  return (
    <div className="w-full h-full">
      <Breadcrumb
        title="about us"
        firstLink="Web"
        mainLink="about us"
        edit={true}
        OnEdit={() => router.push("about_us/about_update")}
      />
      <div className="overflow-auto h-[calc(100%-59px)] shadow-inner horizontal-scroll relative">
        <div className="grid grid-cols-12 h-full">
          <div className="col-span-full md:col-span-3">
            <div className="h-full w-full ">
              <div className="w-full border-b border-lineColor p-3">
                <h2 className="text-textColor text-font18 font-semibold mb-2">
                  Home page Image
                </h2>
                <div className=" w-full">
                  <div className="w-full bg-grayColor border border-lineColor p-3 rounded-md">
                    <Image
                      src={
                        (allData &&
                          allData?.results &&
                          allData?.results?.length > 0 &&
                          allData?.results[0]?.home_page_image) ||
                        imagePreview
                      }
                      width={250}
                      height={250}
                      alt="Uploaded preview"
                      className="max-h-[252px] max-w-[250px] w-full flex mx-auto object-contain"
                    />
                  </div>
                </div>
              </div>
              <div className="w-full  p-3">
                <h2 className="text-textColor text-font18 font-semibold mb-2">
                  About Us page Image
                </h2>
                <div className=" w-full">
                  <div className="w-full bg-grayColor border border-lineColor p-3 rounded-md">
                    <Image
                      src={
                        (allData &&
                          allData?.results &&
                          allData?.results?.length > 0 &&
                          allData?.results[0]?.about_us_image) ||
                        imagePreview
                      }
                      width={250}
                      height={250}
                      alt="Uploaded preview"
                      className="max-h-[252px] max-w-[250px] w-full flex mx-auto object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-full md:col-span-9 h-full">
            <div className="h-full w-full border-t md:border-t-0 border-s border-lineColor px-3 py-3">
              <h2 className="text-font20 font-bold text-textColor mb-2 uppercase">
                About us
              </h2>
              {allData &&
              allData?.results?.length > 0 &&
              allData?.results[0]?.about_description ? (
                <p
                  className="text-textColor text-font14 leading-[24px] mb-1 font-normal text-justify"
                  dangerouslySetInnerHTML={{
                    __html: allData?.results[0]?.about_description || "",
                  }}
                />
              ) : (
                <div className="w-full h-[80%] flex items-center justify-center">
                  <NoData />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
