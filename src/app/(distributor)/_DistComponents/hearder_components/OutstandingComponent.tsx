const OutstandingComponent = ({
  walletData,
}: {
  walletData?: { os_wallet?: number | string };
}) => {
  return (
    <>
      <div className="hidden lg:flex justify-start items-center gap-2 bg-white border min-h-[40px] border-grayBorder rounded-xs shadow-md cursor-pointer p-1 w-fit relative">
        <div className="flex justify-center items-center gap-1 text-font16 text-textColor font-bold overflow-hidden px-2">
          OS:
          <h2 className="text-err">
            {walletData?.os_wallet ? (
              <>
                <p>{"₹" + walletData?.os_wallet}</p>
              </>
            ) : (
              "₹0.00"
            )}
          </h2>
        </div>
      </div>
    </>
  );
};

export default OutstandingComponent;
