import Link from "next/link";
import { useEffect, useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Image from "next/image";
import user from "@/img/user.png";
import { handleBackToStart } from "@/apis/authApis/LoginApis";
import { getCookieByName } from "@/apis/authApis/ExtraLogin";

function DistributorAvatar() {
  const [UserID, setUserID] = useState(0);

  useEffect(() => {
    async function fetchToken() {
      const userIdFromCookie = await getCookieByName("user_id");
      if (userIdFromCookie) {
        setUserID(Number(userIdFromCookie));
      }
    }
    fetchToken();
  }, []);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <div className=" flex justify-start gap-2 items-center">
            <div className="w-[40px] h-[40px] rounded-xs border border-grayBorder bg-bgWhite p-[3px] shadow-md flex justify-center items-center relative">
              <Image
                src={user}
                width={3000}
                height={300}
                objectFit="cover"
                quality={100}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="!p-0 rounded-xs border border-grayBorder"
        >
          <DropdownMenuItem className="border-b border-grayBorder rounded-xs hover:bg-loginfullcolor group transition-all ease-in cursor-pointer">
            <Link
              href={`/distributor-profile?user_id=${UserID}`}
              className="saira text-textColor w-full text-font13 font-medium tracking-wide capitalize px-2  flex justify-start items-center"
            >
              Profile
            </Link>
          </DropdownMenuItem>

          <DropdownMenuItem
            className="rounded-xs hover:bg-loginfullcolor group transition-all ease-in cursor-pointer"
            onClick={() => {
              localStorage?.clear();
              handleBackToStart();
            }}
          >
            <div className="saira text-textColor w-full text-font13 font-medium tracking-wide capitalize px-2  flex justify-start items-center ">
              Logout
            </div>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}

export default DistributorAvatar;
