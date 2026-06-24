import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-10 mt-auto">
      <div className="container mx-auto px-6 text-center">
        <div className="mb-6">
          <h2 className="text-white text-xl font-bold">Balaka Pharmacy</h2>
          <p className="text-sm mt-2">Providing quality healthcare since 2026.</p>
        </div>
        <div className="border-t border-slate-800 pt-6 text-xs">
          <p>© {new Date().getFullYear()} Balaka Pharmacy. All rights reserved.</p>
          <div className="flex justify-center gap-4 mt-4">
            <a href="#" className="hover:text-blue-400">Privacy Policy</a>
            <a href="#" className="hover:text-blue-400">Terms of Service</a>
            <a href="https://www.facebook.com/profile.php?id=100065032422142" className="hover:text-blue-400">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}