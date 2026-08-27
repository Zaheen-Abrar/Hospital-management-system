import Link from "next/link";
import EmptyState from "../components/ui/EmptyState";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 bg-page px-4">
      <EmptyState
        icon="alert"
        title="Page not found"
        description="The page you're looking for doesn't exist."
      />
      <Link
        href="/"
        className="inline-flex h-12 items-center justify-center rounded-sm bg-primary px-8 font-medium text-primary-fg transition-colors hover:bg-primary-hover"
      >
        Go home
      </Link>
    </div>
  );
}