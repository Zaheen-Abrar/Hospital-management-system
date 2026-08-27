"use client";

import React, { createContext, useCallback, useContext, useRef, useState } from "react";
import { Icon } from "./Icon";

type ToastKind = "success" | "info";

interface ToastItem {
  id: number;
  message: string;
  kind: ToastKind;
}

const ToastContext = createContext<(message: string, kind?: ToastKind) => void>(() => {});

export function useToast() {
  return useContext(ToastContext);
}

export function Toaster({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const idRef = useRef(0);

  const show = useCallback((message: string, kind: ToastKind = "success") => {
    const id = ++idRef.current;
    setToasts((prev) => [...prev, { id, message, kind }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  return (
    <ToastContext.Provider value={show}>
      {children}
      {toasts.length > 0 && (
        <div className="fixed bottom-16 left-1/2 -translate-x-1/2 z-50 flex w-full max-w-sm flex-col items-center gap-2 px-4">
          {toasts.map((t) => (
            <div
              key={t.id}
              role="status"
              aria-live="polite"
              className="flex w-full items-center gap-2 rounded-md bg-t1 text-surface px-4 py-3 text-small font-medium shadow-2"
            >
              <Icon name={t.kind === "success" ? "check" : "alert"} size={16} />
              <span className="truncate">{t.message}</span>
            </div>
          ))}
        </div>
      )}
    </ToastContext.Provider>
  );
}