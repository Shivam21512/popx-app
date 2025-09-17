import React from "react";

/**
 * PhoneFrame - puts a phone-like white canvas centered and sized similar to mobile preview
 * children will represent the app screens
 */
export default function PhoneFrame({ children }) {
  return (
    <div className="w-[390px] h-[844px] bg-white rounded-lg shadow-[0_6px_24px_rgba(0,0,0,0.08)] border border-gray-200 overflow-hidden">
      <div className="phone-inner p-6">{children}</div>
    </div>
  );
}
