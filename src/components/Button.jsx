import React from "react";

export default function Button({ children, onClick, variant = "primary", disabled = false, type = "button" }) {
  const base = "w-full py-3 rounded-md font-semibold text-sm transition";
  const styles = {
    primary: "bg-[#6A28FF] text-white shadow",
    secondary: "bg-[#DCC8FF] text-gray-900",
    ghost: "bg-transparent text-[#6A28FF] border border-[#6A28FF]"
  };

  const cls = `${base} ${styles[variant] || styles.primary} ${disabled ? "opacity-60 cursor-not-allowed" : "hover:opacity-95"}`;
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
