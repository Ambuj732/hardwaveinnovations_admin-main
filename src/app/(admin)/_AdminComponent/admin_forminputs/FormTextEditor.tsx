"use client";
import React from "react";
import "react-quill-new/dist/quill.snow.css";
const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });
import dynamic from "next/dynamic";
import {
  Control,
  Controller,
  FieldErrors,
  FieldValues,
  Path,
} from "react-hook-form";
import InputAdminLabel from "./InputAdminLabel";
import InputAdminError from "./InputAdminError";

function FormTextEditor<T extends FieldValues>({
  style,
  errors,
  editorLabel,
  editorName,
  control,
  mandatory,
}: {
  style?: string;
  errors: FieldErrors<T>;
  editorLabel: string;
  editorName: Path<T>;
  control: Control<T>;
  mandatory: boolean;
}) {
  // ✅ Add Quill modules and formats for color support
  const modules = {
    toolbar: [
      [{ header: [1, 2, false] }],
      ["bold", "italic", "underline"],
      [{ color: [] }, { background: [] }], // 🎨 text and background color
      [{ list: "ordered" }, { list: "bullet" }],
      ["link", "image"],
      ["clean"],
    ],
  };

  const formats = [
    "header",
    "bold",
    "italic",
    "underline",
    "color",
    "background", // 🎨 required to retain styling
    "list",
    "bullet",
    "link",
    "image",
  ];

  return (
    <div className="w-full mb-4 relative">
      <InputAdminLabel inputLabel={editorLabel} mandatory={mandatory} />
      <Controller
        name={editorName}
        control={control}
        render={({ field }) => (
          <ReactQuill
            {...field}
            theme="snow"
            value={field.value}
            onChange={(e) => field.onChange(e)}
            className={style}
            placeholder="Enter your title here"
            modules={modules} // ✅ include toolbar config
            formats={formats} // ✅ include allowed formats
          />
        )}
      />
      <InputAdminError errors={errors} inputname={editorName} />
    </div>
  );
}

export default FormTextEditor;

// "use client";
// import React from "react";
// import "react-quill-new/dist/quill.snow.css";
// const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });
// import dynamic from "next/dynamic";
// import {
//   Control,
//   Controller,
//   FieldErrors,
//   FieldValues,
//   Path,
// } from "react-hook-form";
// import InputError from "./InputError";
// import InputLable from "./InputLable";
// function FormTextEditor<T extends FieldValues>({
//   style,
//   errors,
//   editorLabel,
//   editorName,
//   control,
//   mandatory,
// }: {
//   style?: string;
//   errors: FieldErrors<T>;
//   editorLabel: string;
//   editorName: Path<T>;
//   control: Control<T>;
//   mandatory: boolean;
// }) {
//   // const [value, setValue] = useState("");
//   return (
//     <>
//       <div className="w-full mb-4 relative">
//         <InputLable inputLable={editorLabel} mandatory={mandatory} />
//         <Controller
//           name={editorName}
//           control={control}
//           render={({ field }) => (
//             <>
//               <ReactQuill
//                 {...field}
//                 theme="snow"
//                 value={field.value}
//                 onChange={(e) => field.onChange(e)}
//                 className={style}
//                 placeholder="Enter your title here"
//               />
//             </>
//           )}
//         />
//         <InputError errors={errors} inputname={editorName} />
//       </div>
//     </>
//   );
// }

// export default FormTextEditor;
