"use client";
import { AiOutlineCloseCircle } from "react-icons/ai";

interface Props {
  drp: boolean;
  setDrp: React.Dispatch<React.SetStateAction<boolean>>;
  title: string;
}
const ChargesModal = ({ drp, setDrp, title }: Props) => {
  return (
    <>
      {drp && (
        <div className=" overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/60 transition-opacity duration-700 ">
          <div className="max-w-[500px] w-full  bg-white border-s border-lineColor fixed h-full top-0 right-0 bottom-0">
            <div className="border-b bg-grayColor border-lineColor px-4 py-2">
              <div className="flex items-center justify-between">
                <p className="text-textColor text-font16 font-medium uppercase">
                  {title}
                </p>
                <AiOutlineCloseCircle
                  className="text-redColor size-5 cursor-pointer"
                  onClick={() => setDrp(false)}
                />
              </div>
            </div>
            <div className="w-full overflow-hidden  h-[calc(100%-39px)]">
              <div className="h-full w-full p-3 overflow-auto">
                <div className="overflow-auto whitespace-nowrap h-full shadow-inner horizontal-scroll relative">
                  <table className="w-full border border-lineColor">
                    <thead className="w-full bg-TableHeader sticky top-0 z-10">
                      <tr>
                        <th className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-start">
                          Rate Type
                        </th>
                        <th className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-start">
                          Min Amount
                        </th>
                        <th className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-start">
                          Max Amount
                        </th>
                        <th className="text-font13 text-textColor font-medium uppercase px-3 py-[6px] text-start">
                          Charges / Type
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      <tr className="border-collapse hover:bg-grayColor/80 border-b border-lineColor">
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          Flat
                        </td>
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          100.000
                        </td>
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          499.000
                        </td>
                        <td className="px-3  whitespace-nowrap text-font14 text-textColor">
                          <div className="flex items-center">
                            <p className="max-w-[100px] w-full border-s border-lineColor h-[36px] flex items-center px-3">
                              0.21
                            </p>
                            <h6 className="border-s border-lineColor h-[36px] px-2 flex items-center">
                              Cr
                            </h6>
                          </div>
                        </td>
                      </tr>
                      <tr className="border-collapse hover:bg-grayColor/80 border-b border-lineColor">
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          Flat
                        </td>
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          100.000
                        </td>
                        <td className="px-3 py-[7px] whitespace-nowrap text-font14 text-textColor">
                          499.000
                        </td>
                        <td className="px-3  whitespace-nowrap text-font14 text-textColor">
                          <div className="flex items-center">
                            <p className="max-w-[100px] w-full border-s border-lineColor h-[36px] flex items-center px-3">
                              0.21
                            </p>
                            <h6 className="border-s border-lineColor h-[36px] px-2 flex items-center">
                              Cr
                            </h6>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChargesModal;
