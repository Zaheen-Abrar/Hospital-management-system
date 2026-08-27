import React from "react";
import Avatar from "./Avatar";

export default function ListRow({
  name,
  preview,
  meta,
  badge,
  avatarSrc,
  initials,
  onClick,
}: {
  name: string;
  preview?: string;
  meta?: string;
  badge?: React.ReactNode;
  avatarSrc?: string;
  initials?: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full flex items-center gap-3 px-4 py-3 min-h-18 bg-transparent hover:bg-surface-sunken transition-colors text-left cursor-pointer border-b border-divider"
    >
      <Avatar size="md" src={avatarSrc} initials={initials} />
      <span className="flex-1 min-w-0">
        <span className="flex items-baseline justify-between gap-2">
          <span className="font-medium text-body text-t1 truncate">{name}</span>
          {meta && <span className="text-caption text-t3 shrink-0">{meta}</span>}
        </span>
        {(preview || badge) && (
          <span className="flex items-center justify-between gap-2 mt-0.5">
            {preview && <span className="text-small text-t2 truncate">{preview}</span>}
            {badge && <span className="shrink-0">{badge}</span>}
          </span>
        )}
      </span>
    </button>
  );
}