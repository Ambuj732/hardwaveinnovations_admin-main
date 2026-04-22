"use client";
import React from "react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
interface TextEditorProps {
  style?: string;
  value: string;
  setValue: (value: string) => void;
}
const TextEditor = ({ style, setValue, value }: TextEditorProps) => {
  return (
    <ReactQuill
      theme="snow"
      value={value}
      onChange={setValue}
      className={style}
      placeholder="Enter your title here"
    />
  );
};

export default TextEditor;
