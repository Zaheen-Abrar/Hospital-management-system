import React from "react";

export default function Card({
  children,
  tappable = false,
  className = "",
  onClick,
}: {
  children: React.ReactNode;
  tappable?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  const cls = `bg-surface border border-border rounded-lg p-4 ${tappable ? "transition-colors active:bg-surface-sunken cursor-pointer" : ""} ${className}`;

  if (tappable) {
    return (
      <button type="button" onClick={onClick} className={`${cls} text-left w-full`}>
        {children}
      </button>
    );
  }

  return <div className={cls}>{children}</div>;
}