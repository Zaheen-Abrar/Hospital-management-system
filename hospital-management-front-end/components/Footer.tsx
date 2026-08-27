import React from "react";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-divider bg-surface py-10">
      <div className="mx-auto max-w-[1200px] px-4 text-center">
        <div className="mb-6">
          <h2 className="text-lead font-bold text-t1">Balaka Pharmacy</h2>
          <p className="mt-2 text-small text-t3">Providing quality healthcare since 2026.</p>
        </div>
        <div className="border-t border-divider pt-6 text-caption text-t3">
          <p>© {new Date().getFullYear()} Balaka Pharmacy. All rights reserved.</p>
          <div className="mt-4 flex justify-center gap-4">
            <a href="#" className="transition-colors hover:text-t1">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors hover:text-t1">
              Terms of Service
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=100065032422142"
              className="transition-colors hover:text-t1"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}