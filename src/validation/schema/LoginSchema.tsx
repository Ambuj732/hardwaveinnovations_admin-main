import * as yup from "yup";

export const loginSchema = yup.object().shape({
  contact_no: yup
    .string()
    .required("please enter mobile number")
    .matches(/^[6-9]\d{9}$/, "Contact number must be a valid number"),
});

export const otpSchema = yup.object({
  login_pin: yup.string().required("Please enter login pin"),
  confirm_login_pin: yup
    .string()
    .optional()
    .when(["forgotPassword", "isOtp"], {
      is: (forgotPassword: boolean, isOtp: boolean) => forgotPassword || isOtp,
      then: (schema) =>
        schema
          .required("Please confirm your login pin")
          .oneOf(
            [yup.ref("login_pin")],
            "Confirm login pin must match login pin"
          ),
    }),
});

export const verifyOtpSchema = yup.object().shape({
  code: yup
    .string()
    .required("please enter otp")
    .trim()
    .matches(/^\d{6}$/, "OTP must be a 6-digit number"),
});

export const verfiNumberSchema = yup.object().shape({
  contact_no: yup
    .string()
    .required("please enter number")
    .matches(/^[6-9]\d{9}$/, "Contact number must be a valid number"),
});

export const NewPartnerSchema = yup.object().shape({
  name: yup.string().required("Please enter partner name"),
  email: yup
    .string()
    .required("Please enter email")
    .matches(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, "Invalid email address"),
  contact_number: yup
    .string()
    .required("Please enter mobile number")
    .matches(/^[6-9]\d{9}$/, "Contact number must be a valid number"),
  shop_name: yup.string().required("Please enter shop name"),
});
