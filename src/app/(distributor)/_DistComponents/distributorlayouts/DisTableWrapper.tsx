import React from "react";

const DisTableWrapper = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <>
      <div
        className={`relative h-[calc(100%-140px)] md:h-[calc(100%-155px)] overflow-auto horizontal-scroll whitespace-nowrap bg-white ${className}`}
      >
        {children}
      </div>
    </>
  );
};

export default DisTableWrapper;
