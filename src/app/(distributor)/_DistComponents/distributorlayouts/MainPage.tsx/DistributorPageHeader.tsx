import React from "react";

const DistributorPageHeader = ({
  children,
  backChildren,
  smallTitle,
  largeTitle,
}: {
  children?: React.ReactNode;
  backChildren?: React.ReactNode;
  smallTitle?: string[];
  largeTitle: string;
}) => {
  return (
    <div
      className={`w-full border-b border-grayBorder p-2 sm:p-3 overflow-hidden `}
    >
      <div className="flex items-center justify-between gap-2 w-full">
        {backChildren}
        <div className="flex-1 w-[100px]">
          {smallTitle && (
            <p className="text-textColor text-font10 truncate whitespace-nowrap capitalize">
              {smallTitle?.[0]}{" "}
              <span className="text-redColor text-font10">
                / {smallTitle?.[1]}
              </span>
            </p>
          )}
          <p className="text-textColor text-sm sm:text-font16 font-bold truncate whitespace-nowrap capitalize">
            {largeTitle}
          </p>
        </div>
        <div className="shrink-0">{children}</div>
      </div>
    </div>
  );
};

export default DistributorPageHeader;

// import React from "react";

// const PageHeader = () => {
//   return (
//     <>
//       <div className="max-w-full border border-border p-2 sm:p-4 overflow-hidden">
//         <div className="flex items-center gap-2 justify-between w-full">
//           <div className="float-start">
//             <p className="text-textColor text-fontSize12">Back</p>
//             <p className="text-textColor text-fontSize16 font-bold truncate">
//               Page Header assSASsas ASs SA s Ss S s AASas Sa sAS asAS asAS asA S
//             </p>
//           </div>
//           <div className="float-end">
//             <button className="bg-redColor text-textColor text-fontSize12 font-semibold px-2 py-1">
//               Add
//             </button>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default PageHeader;
