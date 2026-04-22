"use client";
import InputError from "@/component/FormField/InputError";
import { Control, Controller, FieldErrors, FieldValues } from "react-hook-form";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";

function TextEditor({
  style,
  errors,
  editorName,
  control,
}: {
  style?: string;
  errors: FieldErrors<FieldValues>;
  editorName: string;
  control: Control<FieldValues>;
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
    "link",
    "image",
  ];

  return (
    <>
      <Controller
        name={editorName}
        control={control}
        render={({ field }) => (
          <ReactQuill
            {...field}
            value={field.value}
            theme="snow"
            onChange={(e) => field.onChange(e)}
            className={style}
            placeholder="Enter your title here"
            modules={modules}
            formats={formats}
          />
        )}
      />
      {errors && <InputError errors={errors} inputname={editorName} />}
    </>
  );
}

export default TextEditor;

// "use client";
// import React from "react";
// import ReactQuill from "react-quill-new";
// import "react-quill-new/dist/quill.snow.css";
// interface TextEditorProps {
//   style?: string;
//   value: string;
//   setValue: (value: string) => void;
// }
// const TextEditor = ({ style, setValue, value }: TextEditorProps) => {
//   return (
//     <ReactQuill
//       theme="snow"
//       value={value}
//       onChange={setValue}
//       className={style}
//       placeholder="Enter your title here"
//     />
//   );
// };

// export default TextEditor;
