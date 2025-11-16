import React from "react";

export default function Checkbox({ className = "", ...props }) {
  return (
    <input
      type="checkbox"
      {...props}
      className={`rounded border-gray-300 text-indigo-600 shadow-sm focus:ring-indigo-500 ${className}`}
    />
  );
}
