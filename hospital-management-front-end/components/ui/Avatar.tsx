import React from "react";

const sizes = {
  sm: "w-9 h-9 text-small",
  md: "w-12 h-12 text-body",
  lg: "w-16 h-16 text-lead",
  xl: "w-24 h-24 text-h2",
} as const;

export default function Avatar({
  size = "md",
  src,
  alt,
  initials,
  className = "",
}: {
  size?: keyof typeof sizes;
  src?: string;
  alt?: string;
  initials?: string;
  className?: string;
}) {
  const cls = `rounded-full flex items-center justify-center overflow-hidden shrink-0 bg-primary-tint text-primary font-bold ${sizes[size]} ${className}`;

  if (src) {
    return <img src={src} alt={alt || "avatar"} className={`${cls} object-cover`} />;
  }

  return (
    <div aria-hidden="true" className={cls}>
      {initials || "?"}
    </div>
  );
}