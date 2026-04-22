"use client";
import Breadcrumb from "@/component/global/Breadcrumb";
import { useState } from "react";
import withAdminContent from "../_AdminComponent/adminLayout/withAdminContent";
import GlobalBankModal from "./GlobalBankModal";
import GlobalBankTable from "./GlobalBankTable";
import ImportModal from "./ImportModal";
import ExportModal from "./ExportModal";

const Page = () => {
  const [globalBankModal, setGlobalBankModal] = useState(false);
  const [globalBankUpdateItem, setGlobalBankUpdateItem] = useState({});
  const [importModal, setImportModal] = useState(false);
  const [exportModal, setExportModal] = useState(false);

  const EnhancedGlobalBankTable = withAdminContent(
    GlobalBankTable,
    "admin_hub/master/global-bank/",
    undefined,
    undefined,
    undefined,
    undefined,
    true,
    true,
    () => setImportModal(true),
    () => setExportModal(true)
  );

  return (
    <div className="w-full h-full">
      <Breadcrumb
        firstLink="Global Bank"
        mainLink="Global Bank List"
        title="Global Bank"
        CreateModel={() => {
          setGlobalBankUpdateItem({});
          setGlobalBankModal(!globalBankModal);
        }}
        createBtn={true}
        createBtnTitle="Add Global Bank"
      />
      {globalBankModal && (
        <GlobalBankModal
          modal={globalBankModal}
          setModal={setGlobalBankModal}
          globalBankUpdateItem={globalBankUpdateItem}
          setGlobalBankUpdateItem={setGlobalBankUpdateItem}
        />
      )}
      {importModal && (
        <ImportModal model={importModal} setModel={setImportModal} />
      )}
      {exportModal && (
        <ExportModal model={exportModal} setModel={setExportModal} />
      )}

      <EnhancedGlobalBankTable
        setUpdateItem={setGlobalBankUpdateItem}
        setModal={setGlobalBankModal}
      />

      {/* <Sorting
        isFilterButton={true}
        importBtn={true}
        ExportBtn={true}
        OnImportBtn={() => setImportModal(!importModal)}
        OnExportBtn={() => setExportModal(!exportModal)}
      /> */}
      {/* <TableLayout>
        <div className="overflow-auto h-full shadow-inner horizontal-scroll relative">
          <table
            className={`w-full ${
              loading || clients?.length === 0 ? "h-full" : "h-full"
            }`}
          >
            <thead className="w-full bg-TableHeader sticky top-0 z-10">
              <tr>
                {tableHeader.map((item, index) => (
                  <th
                    className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-start"
                    key={index}
                  >
                    {item.label}
                  </th>
                ))}
                <th className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-center w-[80px]">
                  Action
                </th>
              </tr>
            </thead>
            {loading ? (
              <TableLoader />
            ) : (
              <tbody>
                {clients?.length > 0 ? (
                  clients.map((item, index) => (
                    <tr
                      key={index}
                      className="border-collapse hover:bg-grayColor/80 border-b border-lineColor"
                    >
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        {item.srNo}
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        STATE BANK OF INDIA
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        SBI
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        SBIN0000001
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        1177
                      </td>

                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        <SwitchToggle
                          IsDeActive={active}
                          toggleClick={() => setActive(!active)}
                        />
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        <SwitchToggle
                          IsDeActive={active}
                          toggleClick={() => setActive(!active)}
                        />
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        <SwitchToggle
                          IsDeActive={active}
                          toggleClick={() => setActive(!active)}
                        />
                      </td>
                      <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                        <div className="flex items-center justify-center">
                          <ActionButton onEdit={true} />
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <NoDataFound />
                )}
              </tbody>
            )}
          </table>
        </div>
      </TableLayout> */}
      {/* <Pagination /> */}
    </div>
  );
};

export default Page;
