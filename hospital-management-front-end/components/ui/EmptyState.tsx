import React from "react";
import { Icon, type IconName } from "./Icon";
import Button from "./Button";

export default function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}: {
  icon: IconName;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="flex flex-col items-center gap-2 py-12 px-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-tint text-primary">
        <Icon name={icon} size={28} />
      </div>
      <h3 className="text-h3 font-bold text-t1">{title}</h3>
      <p className="max-w-xs text-small text-t2">{description}</p>
      {actionLabel && onAction && (
        <Button variant="primary" icon="plus" onClick={onAction} className="mt-3">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}