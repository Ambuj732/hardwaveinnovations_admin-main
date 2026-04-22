import React from "react";

const DisContentWrapper = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <>
      <div
        className={`shadow-md bg-white !mt-0 lg:row-span-4 w-full h-full overflow-x-hidden ${className} `}
      >
        {children}
      </div>
    </>
  );
};

export default DisContentWrapper;
