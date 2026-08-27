"use client";

import React from "react";
import { useTheme } from "../theme-provider";
import { Icon } from "./Icon";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="inline-flex items-center gap-2 h-10 px-3 rounded-full bg-surface border border-border text-t2 font-medium text-small transition-colors hover:text-t1 cursor-pointer"
    >
      <Icon name={isDark ? "sun" : "moon"} />
      {isDark ? "Light" : "Dark"}
    </button>
  );
}