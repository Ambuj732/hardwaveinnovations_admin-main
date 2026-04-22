import React from "react";

interface Props {
  totalPages: number;
  pageNumber: number;
  setPageNumber: React.Dispatch<React.SetStateAction<number>>;
  page_size: number;
  totalcount: number;
}

function DistributorPagination({
  totalPages,
  pageNumber,
  setPageNumber,
  page_size,
  totalcount,
}: Props) {
  const renderPageNumbers = () => {
    const pageNumbers = [];

    // Render first page
    pageNumbers.push(
      <button
        key={1}
        onClick={() => setPageNumber(1)}
        disabled={pageNumber === 1}
        className={` ${
          pageNumber === 1
            ? "text-white size-[30px] rounded-full bg-redColor"
            : `text-textColor`
        } flex justify-center items-center py-1 px-1 text-font13 family`}
      >
        {1}
      </button>
    );

    // Render ellipsis if necessary
    if (pageNumber > 3) {
      pageNumbers.push(
        <span key="ellipsis1" className="px-1">
          ...
        </span>
      );
    }

    // Render page numbers around the current page
    const startPage = Math.max(2, pageNumber - 1);
    const endPage = Math.min(totalPages - 1, pageNumber + 1);

    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(
        <button
          key={i}
          onClick={() => setPageNumber(i)}
          className={` ${
            pageNumber === i
              ? "text-white size-[30px] rounded-full bg-redColor"
              : `text-textColor`
          } flex justify-center items-center py-1 px-1 text-font13 family`}
        >
          {i}
        </button>
      );
    }
    // Render ellipsis if necessary
    if (pageNumber < totalPages - 2) {
      pageNumbers.push(
        <span key="ellipsis2" className="px-1">
          ...
        </span>
      );
    }
    // Render last page
    if (totalPages > 1) {
      pageNumbers.push(
        <button
          key={totalPages}
          onClick={() => setPageNumber(totalPages)}
          disabled={pageNumber === totalPages}
          className={` ${
            pageNumber === totalPages
              ? "text-white size-[30px] rounded-full bg-redColor"
              : `text-textColor`
          } flex justify-center items-center py-1 px-1 text-font13 family `}
        >
          {totalPages}
        </button>
      );
    }

    return pageNumbers;
  };

  return (
    <div className="h-[40px] border-t border-grayBorder relative">
      <div className="w-full px-3 py-[5px] flex md:justify-between items-center justify-start absolute bottom-0 left-0 right-0 bg-white z-[1] h-[38.5px]">
        <div className="w-full hidden md:block">
          <p className="text-font12 font-medium text-textColor">
            Showing {totalcount > page_size ? page_size : totalcount} of{" "}
            {totalcount} results
          </p>
        </div>

        {totalcount > 20 && (
          <div className="flex items-center gap-2 justify-end">
            <button
              type="button"
              className="text-font12 font-semibold cursor-pointer hover:text-redColor disabled:cursor-not-allowed disabled:text-textColor text-textColor"
              onClick={() => setPageNumber(pageNumber - 1)}
              disabled={pageNumber === 1}
            >
              {/* <FaStepBackward className="font-normal text-font12" /> */}
              PREVIOUS
            </button>
            {renderPageNumbers()}
            <button
              type="button"
              className=" text-font12 font-semibold cursor-pointer hover:text-redColor disabled:cursor-not-allowed disabled:text-textColor text-textColor"
              onClick={() => setPageNumber(pageNumber + 1)}
              disabled={pageNumber === totalPages || pageNumber >= totalPages}
            >
              {/* <FaStepForward className="font-normal text-font12" /> */}
              NEXT
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default DistributorPagination;
