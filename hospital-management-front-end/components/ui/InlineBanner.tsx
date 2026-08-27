import React from "react";
import { Icon, type IconName } from "./Icon";

type Kind = "success" | "danger" | "warning" | "info";

const styles: Record<Kind, string> = {
  success: "bg-success-bg text-success",
  danger: "bg-danger-bg text-danger",
  warning: "bg-warning-bg text-warning",
  info: "bg-info-bg text-info",
};

const icons: Record<Kind, IconName> = {
  success: "check",
  danger: "alert",
  warning: "alert",
  info: "alert",
};

export default function InlineBanner({
  kind,
  message,
  actionLabel,
  onAction,
  className = "",
}: {
  kind: Kind;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}) {
  return (
    <div
      role="alert"
      className={`flex items-center gap-3 rounded-md px-4 py-3 text-small font-medium ${styles[kind]} ${className}`}
    >
      <Icon name={icons[kind]} size={18} className="shrink-0" />
      <span className="flex-1">{message}</span>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="shrink-0 font-bold text-t1 underline decoration-current underline-offset-2 cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}