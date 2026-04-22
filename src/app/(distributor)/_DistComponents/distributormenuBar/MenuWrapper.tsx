import { usePathname, useRouter } from "next/navigation";

interface MobileWrapperType {
  icon: React.ReactNode;
  menu: string;
  url?: string;
  handleClose: () => void;
}

export const MenuWrapper = ({
  icon,
  menu,
  url,
  handleClose,
}: MobileWrapperType) => {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div
      className={`flex justify-start items-center gap-2 bg-white border ${
        pathname === url ? "border-redColor " : "border-grayBorder"
      } rounded-md shadow-md cursor-pointer p-1 `}
      onClick={() => {
        router.push(url as string);
        handleClose();
      }}
    >
      <div className="size-[25px] flex justify-center items-center rounded-full overflow-hidden">
        {icon}
      </div>
      <div className="flex justify-between items-center flex-1 pr-2 cursor-pointer">
        <p className=" font-medium capitalize">{menu}</p>
      </div>
    </div>
  );
};
