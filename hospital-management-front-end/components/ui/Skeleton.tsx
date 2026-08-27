import React from "react";

export default function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`rounded-md bg-skeleton animate-pulse ${className}`.trim()} aria-hidden="true" />;
}