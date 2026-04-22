import * as yup from "yup";

interface schemaType {
  name?: yup.Maybe<string>;
  contact_no: string;
  alternate_contact_no: string;
  email: string;
  partner_category?: yup.Maybe<string>;
  aadhar_number: string;
  pan_card: string;
  pan_response?: yup.Maybe<string>;
  address?: yup.Maybe<string>;
  state?: yup.Maybe<string>;
  city?: yup.Maybe<string>;
  zip_code?: yup.Maybe<string>;
}

export const AdminSchema: yup.ObjectSchema<schemaType> = yup.object().shape({
  name: yup.string().required("Name is required"),

  contact_no: yup
    .string()
    .trim()
    .required("Please enter contact number")
    .matches(/^[6-9]\d{9}$/, "Contact number must be a valid number"),

  alternate_contact_no: yup
    .string()
    .trim()
    .required("Please enter alternate contact number")
    .matches(/^[6-9]\d{9}$/, "Contact number must be a valid number"),

  email: yup
    .string()
    .trim()
    .required("Please enter an email address")
    .email("Email must be a valid email address")
    .matches(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, "Invalid email address"),

  partner_category: yup.string().notRequired(),

  aadhar_number: yup
    .string()
    .trim()
    .required("Aadhaar number is required")
    .matches(/^\d{12}$/, "Aadhaar number must be a valid number")
    .min(12, "Aadhaar number must be exactly 12 digits")
    .max(12, "Aadhaar number must be exactly 12 digits"),

  pan_card: yup
    .string()
    .trim()
    .required("PAN number is required")
    .matches(/^[a-z]{5}[0-9]{4}[a-z]{1}$/, "PAN number must be a valid number")
    .min(10, "Aadhaar number must be exactly 10 digits")
    .max(10, "Aadhaar number must be exactly 10 digits"),

  pan_response: yup.string().notRequired(),
  address: yup.string().required("Address is required"),
  state: yup.string().required("State is required"),
  city: yup.string().required("City is required"),
  zip_code: yup.string().required("Zip code is required"),
});
