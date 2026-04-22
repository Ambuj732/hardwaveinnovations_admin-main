"use client";
import withAdminContent from "@/app/(admin)/_AdminComponent/adminLayout/withAdminContent";
import Breadcrumb from "@/component/global/Breadcrumb";
import { useParams, useRouter } from "next/navigation";
import { useLocalStorage } from "usehooks-ts";
import SubserviceTable from "./SubserviceTable";

const SubServicePage = () => {
  const params = useParams();
  const router = useRouter();

  const [serviceProviderName, {}, removeServiceProviderName] = useLocalStorage(
    "serviceProviderName",
    ""
  );

  const EnhancedSubserviceTable = withAdminContent(
    SubserviceTable,
    "admin_hub/master/sub/service-provider/",
    { sp_id: params.subService_id as string }
  );

  return (
    <div className="w-full h-full">
      <Breadcrumb
        title="Services"
        firstLink="Services"
        secondLink="sub services"
        mainLink={`${serviceProviderName}`}
        back={true}
        OnBack={() => {
          removeServiceProviderName();
          router.push("/admin-services/service_providers");
        }}
      />

      <EnhancedSubserviceTable />
    </div>
  );
};

export default SubServicePage;
