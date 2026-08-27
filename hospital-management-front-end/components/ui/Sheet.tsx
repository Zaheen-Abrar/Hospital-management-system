"use client";

import React, { useEffect } from "react";
import { Icon } from "./Icon";

export default function Sheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-overlay" onClick={onClose} />
      <div className="absolute bottom-0 left-0 right-0 mx-auto w-full max-w-2xl rounded-t-lg bg-surface p-5 shadow-2">
        {title && (
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-h3 font-bold text-t1">{title}</h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex h-10 w-10 items-center justify-center rounded-full text-t3 hover:text-t1 hover:bg-surface-sunken transition-colors cursor-pointer"
            >
              <Icon name="close" />
            </button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}