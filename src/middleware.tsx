// VIRAJ CODE
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  handleGetUrlValidation,
  handleGetUserProfile,
} from "./apis/middlewareServices/MiddlewareServices";
// import { MeddlewareMenuService } from "./app/(retailers)/_components/menuBar/RetailerStaticMenu";

const RedirectService = (url: string, request: NextRequest) => {
  return NextResponse.redirect(new URL(url, request.url));
};

export async function middleware(request: NextRequest) {
  const myEnv = process.env.Service_Under_Maintenance;
  const isAdminLoginVerifed = request.cookies.get("isAdminLoginVerifed");
  const isRetailerLoginVerifed = request.cookies.get("isRetailerLoginVerifed");
  const isDistributorLoginVerifed = request.cookies.get(
    "isDistributorLoginVerifed"
  );
  const isGenerated = request.cookies.get("isGenerated");
  const isAdminOtpVerified = request.cookies.get("isAdminOtpVerified");
  const CreateCredentials = request.cookies.get("CreateCredentials");
  const isDistributorDetails = request.cookies.get("isDistributorDetails");
  const isRetailerDetails = request.cookies.get("isRetailerDetails");
  const newPartner = request.cookies.get("newPartner");
  const isKycVerified = request.cookies.get("isKycVerified");

  const currentPath = request.nextUrl.pathname;

  // adminBybassToken
  const firstName = currentPath.split("-")[0];

  // kyc direct logic for retailer and downline
  const userProfileData = await handleGetUserProfile();

  const urlValidationData = await handleGetUrlValidation();
  // console.log("LargeScreenMenu::: ", MeddlewareMenuService);
  // console.log("urlValidationData::: ", urlValidationData.data.results);

  interface MenuItem {
    id: number;
    url: string;
    sp_id: number;
    status?: boolean;
  }

  const mergeArrays = (
    fetchedData: MenuItem[],
    largeScreenMenu: MenuItem[]
  ) => {
    return largeScreenMenu.map((menuItem: MenuItem) => {
      const matchedData = fetchedData?.find(
        (data: MenuItem) => data.sp_id === menuItem.sp_id
      );
      if (matchedData) {
        return {
          ...menuItem,
          ...matchedData,
        };
      }

      return menuItem;
    });
  };

  // if (isRetailerLoginVerifed?.value === "true") {
  //   const newMenu = mergeArrays(
  //     urlValidationData.data.results,
  //     MeddlewareMenuService as MenuItem[]
  //   );

  //   const restrictedItem = newMenu.find(
  //     (item: MenuItem) => item.url === currentPath && item.status !== true
  //   );

  //   if (restrictedItem) {
  //     return RedirectService("/retailer-dashboard", request);
  //   }
  // }
  if (
    isRetailerLoginVerifed?.value === "true" &&
    !userProfileData?.data?.is_kyc_verified &&
    currentPath !== "/retailer-dashboard"
  ) {
    return RedirectService("/retailer-dashboard", request);
  }
  if (
    isDistributorLoginVerifed?.value === "true" &&
    !userProfileData?.data?.is_kyc_verified &&
    currentPath !== "/distributor-dashboard"
  ) {
    return RedirectService("/distributor-dashboard", request);
  }
  // kyc direct logic for retailer and downline

  if (
    isAdminLoginVerifed?.value === "true" ||
    isRetailerLoginVerifed?.value === "true" ||
    isDistributorLoginVerifed?.value === "true"
  ) {
    if (myEnv === "true") {
      if (currentPath !== "/service-under-maintenance") {
        return RedirectService("/service-under-maintenance", request);
      }
    } else {
      if (
        [
          "/verifyotp",
          "/login",
          "/loginaccount",
          "verifyDistributor",
          "/verifyRetailer",
          "/service-under-maintenance",
        ].includes(currentPath) ||
        ["/retailer", "/distributor", "/admin"].includes(firstName)
      ) {
        // if admin is logged in then this will not allow to redirect to downline or retailer modules
        if (isAdminLoginVerifed?.value === "true" && firstName !== "/admin") {
          return RedirectService("/", request);
        }
        // if retailer is logged in then this will not allow to redirect to downline or admin modules
        if (
          isRetailerLoginVerifed?.value === "true" &&
          firstName !== "/retailer"
        ) {
          return RedirectService("/retailer-dashboard", request);
        }
        // if downline is logged in then this will not allow to redirect to retailer or admin modules
        if (
          isDistributorLoginVerifed?.value === "true" &&
          firstName !== "/distributor"
        ) {
          return RedirectService("/distributor-dashboard", request);
        }
      } else if (currentPath === "/") {
        // if retailer is logged-in and user tries to redirect to admin then it will not allow it
        if (isRetailerLoginVerifed?.value === "true") {
          return RedirectService("/retailer-dashboard", request);
        }
        // if downline is logged-in and user tries to redirect to admin then it will not allow it
        if (isDistributorLoginVerifed?.value === "true") {
          return RedirectService("/distributor-dashboard", request);
        }
      }
    }
  } else {
    // else part is for login flow
    if (isGenerated?.value === "true") {
      if (currentPath !== "/verifynumber") {
        return RedirectService("/verifynumber", request);
      }
    } else if (isAdminOtpVerified?.value === "true") {
      if (currentPath !== "/verifyotp") {
        return RedirectService("/verifyotp", request);
      }
    } else if (CreateCredentials?.value === "true") {
      if (currentPath !== "/otp") {
        return RedirectService("/otp", request);
      }
    } else if (isRetailerDetails?.value === "true") {
      if (currentPath !== "/verifyRetailer") {
        return RedirectService("/verifyRetailer", request);
      }
    } else if (isDistributorDetails?.value === "true") {
      if (currentPath !== "/verifyDistributor") {
        return RedirectService("/verifyDistributor", request);
      }
    } else if (newPartner?.value === "true") {
      if (currentPath !== "/newPartner") {
        return RedirectService("/newPartner", request);
      }
    } else if (isKycVerified?.value === "true") {
      if (currentPath !== "/kyc-verification") {
        return RedirectService("/kyc-verification", request);
      }
    } else {
      if (currentPath !== "/login" && currentPath !== "/forgot") {
        return RedirectService("/login", request);
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};

// import { NextRequest, NextResponse } from "next/server";
// import { handleGetUserProfile } from "./apis/middlewareServices/MiddlewareServices";

// const RedirectService = (url: string, request: NextRequest) => {
//   return NextResponse.redirect(new URL(url, request.url));
// };

// export async function middleware(request: NextRequest) {
//   const isAdminLoginVerifed = request.cookies.get("isAdminLoginVerifed");
//   const isGenerated = request.cookies.get("isGenerated");
//   const isAdminOtpVerified = request.cookies.get("isAdminOtpVerified");
//   const CreateCredentials = request.cookies.get("CreateCredentials");
//   const newPartner = request.cookies.get("newPartner");
//   // retailer
//   const isRetailerLoginVerifed = request.cookies.get("isRetailerLoginVerifed");

//   const currentPath = request.nextUrl.pathname;

//   // kyc direct logic for retailer and downline
//   const userProfileData = await handleGetUserProfile();

//   // if (
//   //   isRetailerLoginVerifed?.value === "true" &&
//   //   !userProfileData?.data?.is_kyc_verified &&
//   //   currentPath !== "/retailer-dashboard"
//   // ) {
//   //   return RedirectService("/retailer-dashboard", request);
//   // }

//   // if (isAdminLoginVerifed?.value === "true") {
//   //   if (["/verifyotp", "/login", "/otp"].includes(currentPath)) {
//   //     // if admin is logged in then this will not allow to redirect to downline or retailer modules
//   //     if (isAdminLoginVerifed?.value === "true") {
//   //       return RedirectService("/dashboard", request);
//   //     }
//   //   } else if (currentPath === "/") {
//   //     // if retailer is logged-in and user tries to redirect to admin then it will not allow it
//   //     //   if (isRetailerLoginVerifed?.value === "true") {
//   //     //     return RedirectService("/retailer-dashboard", request);
//   //     //   }
//   //     //   // if downline is logged-in and user tries to redirect to admin then it will not allow it
//   //     //   if (isDistributorLoginVerifed?.value === "true") {
//   //     //     return RedirectService("/distributor-dashboard", request);
//   //     //   }
//   //   }
//   // } else if (isGenerated?.value === "true") {
//   //   if (currentPath !== "/verifynumber") {
//   //     return RedirectService("/verifynumber", request);
//   //   }
//   // } else if (isAdminOtpVerified?.value === "true") {
//   //   if (currentPath !== "/verifyotp") {
//   //     return RedirectService("/verifyotp", request);
//   //   }
//   // } else if (CreateCredentials?.value === "true") {
//   //   if (currentPath !== "/otp") {
//   //     return RedirectService("/otp", request);
//   //   }
//   // } else if (newPartner?.value === "true") {
//   //   if (currentPath !== "/partner") {
//   //     return RedirectService("/partner", request);
//   //   }
//   // } else {
//   //   if (currentPath !== "/login" && currentPath !== "/forgot") {
//   //     return RedirectService("/login", request);
//   //   }
//   // }
//   return NextResponse.next();
// }

// export const config = {
//   matcher: ["/((?!api|_next|.*\\..*).*)"],
// };
