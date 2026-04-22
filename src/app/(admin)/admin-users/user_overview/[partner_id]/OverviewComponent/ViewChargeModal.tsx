"use client";
import ModalWrapper from "@/components/modal/ModalWrapper";

export const ViewChargeModal = ({
  charges,
  chargesModel,
  setChargesModel,
}: {
  charges: Record<string, string>[];
  chargesModel: boolean;
  setChargesModel: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  return (
    <ModalWrapper
      modeltitle="Charges"
      model={chargesModel}
      handleClose={() => setChargesModel(false)}
      className="max-w-[700px]    "
    >
      {!charges || charges.length === 0 ? (
        <div className="text-black text-font13 border-grayBorder whitespace-nowrap font-semibold uppercase px-4 py-[7px] border-l text-center">
          No category data found
        </div>
      ) : (
        <table className="w-full border-collapse border-s-0 border-e-0 p-4">
          <thead className="bg-foreground">
            <tr className="!border-b border-grayBorder">
              <th className="text-black text-font13 border-grayBorder whitespace-nowrap font-semibold uppercase px-4 py-[7px] border-l">
                Charge Type
              </th>
              <th className="text-black text-font13 border-grayBorder whitespace-nowrap font-semibold uppercase px-4 py-[7px] border-l">
                Rate Type
              </th>
              {Number(charges[0]?.minimum) > 0 && (
                <>
                  <th className="text-black text-font13 border-grayBorder whitespace-nowrap font-semibold uppercase px-4 py-[7px] border-l">
                    Minimum
                  </th>
                  <th className="text-black text-font13 border-grayBorder whitespace-nowrap font-semibold uppercase px-4 py-[7px] border-l">
                    Maximum
                  </th>
                </>
              )}
              <th className="text-black text-font13 border-grayBorder whitespace-nowrap font-semibold uppercase px-4 py-[7px] border-l">
                Rate
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-grayBorder">
            {charges?.map((charge: Record<string, string>, index: number) => {
              return (
                <tr key={index} className="!border-b border-grayBorder">
                  <td className="text-center text-black text-font13 border-grayBorder whitespace-nowrap font-medium border-l px-4 py-[6px]">
                    {charge.charge_type}
                  </td>
                  <td className="text-center text-black text-font13 border-grayBorder whitespace-nowrap font-medium border-l px-4 py-[6px]">
                    {charge.rate_type}
                  </td>
                  {Number(charge?.minimum) > 0 && (
                    <>
                      <td className="text-center text-black text-font13 border-grayBorder whitespace-nowrap font-medium border-l px-4 py-[6px]">
                        {charge?.minimum}
                      </td>
                      <td className="text-center text-black text-font13 border-grayBorder whitespace-nowrap font-medium border-l px-4 py-[6px]">
                        {charge?.maximum}
                      </td>
                    </>
                  )}
                  <td className="text-center text-black text-font13 border-grayBorder whitespace-nowrap font-medium border-l px-4 py-[6px]">
                    {charge?.rate}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </ModalWrapper>
  );
};
