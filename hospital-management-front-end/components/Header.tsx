import Link from "next/link";
import ThemeToggle from "./ui/theme-toggle";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface">
      <nav className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 md:px-6">
        {/* Brand/Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary font-bold text-primary-fg">
            BP
          </div>
          <span className="text-lead font-bold text-t1">
            Balaka<span className="text-primary">Pharmacy</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 text-small font-medium text-t2 md:flex">
          <Link href="/" className="transition-colors hover:text-t1">
            Home
          </Link>
          <Link href="/about" className="transition-colors hover:text-t1">
            About
          </Link>
          <Link href="/services" className="transition-colors hover:text-t1">
            Services
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/login"
            className="inline-flex h-10 items-center justify-center rounded-sm bg-primary px-4 text-small font-medium text-primary-fg transition-colors hover:bg-primary-hover"
          >
            Portal login
          </Link>
        </div>
      </nav>
    </header>
  );
}