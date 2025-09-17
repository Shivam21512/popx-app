import React from "react";

export default function InputField({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
  name,
}) {
  return (
    <label className="block mb-4 text-sm">
      <span className="text-purple-600 text-xs font-medium">{label}</span>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="mt-2 block w-full rounded-md border border-gray-300 p-3 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-0"
      />
    </label>
  );
}
