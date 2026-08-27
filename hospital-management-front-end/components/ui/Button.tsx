import React from "react";
import { Icon, type IconName } from "./Icon";

type Variant = "primary" | "secondary" | "ghost" | "call" | "danger";
type Size = "patient" | "doctor";

const base =
  "inline-flex items-center justify-center gap-2 font-medium transition-colors cursor-pointer select-none disabled:opacity-60";

const sizes: Record<Size, string> = {
  patient: "h-12 px-6 text-body",
  doctor: "h-10 px-4 text-small",
};

const variants: Record<Variant, string> = {
  primary: "bg-primary text-primary-fg hover:bg-primary-hover",
  secondary: "bg-surface text-t1 border border-border hover:bg-surface-sunken",
  ghost: "bg-transparent text-t2 hover:text-t1 hover:bg-surface-sunken",
  call: "bg-success text-white hover:brightness-95 rounded-pill",
  danger: "bg-danger text-white hover:brightness-95",
};

export default function Button({
  children,
  variant = "primary",
  size = "patient",
  pill = false,
  icon,
  type = "button",
  fullWidth = false,
  ariaLabel,
  className = "",
  ...rest
}: {
  children?: React.ReactNode;
  variant?: Variant;
  size?: Size;
  pill?: boolean;
  icon?: IconName;
  type?: "button" | "submit";
  fullWidth?: boolean;
  ariaLabel?: string;
  className?: string;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type" | "className">) {
  return (
    <button
      type={type}
      aria-label={ariaLabel}
      className={`${base} ${sizes[size]} ${variants[variant]} ${pill ? "rounded-pill" : "rounded-sm"} ${fullWidth ? "w-full" : ""} ${className}`.trim()}
      {...rest}
    >
      {icon && <Icon name={icon} size={size === "doctor" ? 16 : 18} />}
      {children}
    </button>
  );
}