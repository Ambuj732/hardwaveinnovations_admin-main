export const adminMenu = [
  {
    label: "dashboard",
    path: "/admin-home",
    submenus: [],
  },
  {
    label: "Web",
    path: "/admin-web",
    submenus: [
      { label: "banner", path: "/admin-web/banner" },
      { label: "partners", path: "/admin-web/partner" },
      { label: "newsletter", path: "/admin-web/newsletter" },
      { label: "about us", path: "/admin-web/about_us" },
      { label: "services", path: "/admin-web/services" },
      { label: "Services Group", path: "/admin-web/services/services-group" },
      { label: "randoms tuff", path: "/admin-web/randomstuff" },
      { label: "contact enquiry", path: "/admin-web/contact" },
    ],
  },
  {
    label: "master",
    path: "/admin-master",
    submenus: [
      { label: "HSN/SAC", path: "/admin-master/hsn" },
      { label: "announcement", path: "/admin-master/announcement" },
    ],
  },
  {
    label: "service",
    path: "/admin-services",
    submenus: [
      { label: "service", path: "/admin-services/service" },
      { label: "service providers", path: "/admin-services/service_providers" },
    ],
  },
  {
    label: "Capital Management",
    path: "/admin-capital",
    submenus: [],
  },
  {
    label: "Fund Management",
    path: "/admin-managefunds",
    submenus: [
      { label: "Fund Request", path: "/admin-managefunds/capital_request" },
      { label: "Bank List", path: "/admin-managefunds/bank_list" },
    ],
  },
  {
    label: "Users",
    path: "/admin-users",
    submenus: [
      { label: "User List", path: "/admin-users" },
      { label: "New Onboarding", path: "/admin-users/newOnboarding" },
    ],
  },
  {
    label: "System Operator Changes",
    path: "/admin-othercharge",
    submenus: [],
  },
  {
    label: "Global Bank",
    path: "/admin-globalbank",
    submenus: [],
  },
  {
    label: "Reverse Transaction",
    path: "/admin-reversetransaction",
    submenus: [],
  },
  {
    label: "Device Booking",
    path: "/admin-devicebooking",
    submenus: [
      { label: "category", path: "/admin-devicebooking/category" },
      { label: "product list", path: "/admin-devicebooking/product" },
      { label: "serial number", path: "/admin-devicebooking/serial_number" },
      { label: "order product", path: "/admin-devicebooking/order_product" },
      { label: "order booking", path: "/admin-devicebooking/booking" },
    ],
  },
  {
    label: "Reports",
    path: "/admin-reports",
    submenus: [
      // {
      //   label: "service transaction",
      //   path: "service_transaction",
      // },
      // {
      //   label: "service retailers",
      //   path: "service_retailers",
      // },
      // {
      //   label: "tds report",
      //   path: "tds_report",
      // },
      // {
      //   label: "gst report",
      //   path: "gst_report",
      // },
    ],
  },
];
