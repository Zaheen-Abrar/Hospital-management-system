import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white border-b border-slate-100 sticky top-0 z-50 shadow-sm">
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Brand/Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-700 rounded-lg flex items-center justify-center text-white font-bold text-xl">
            BP
          </div>
          <span className="text-2xl font-bold text-slate-800 tracking-tight">
            Balaka<span className="text-blue-700">Pharmacy</span>
          </span>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-slate-600 font-medium">
          <Link href="/" className="hover:text-blue-700 transition-colors">
            Home
          </Link>
          <Link href="/about" className="hover:text-blue-700 transition-colors">
            About
          </Link>
         { 
}
          <Link href="/services" className="hover:text-blue-700 transition-colors">
            Services
          </Link>
        </div>
        

        <div className="flex items-center gap-4">
          <Link 
            href="/login" 
            className="px-6 py-2 bg-blue-700 text-white rounded-full hover:bg-blue-800 transition-all font-semibold shadow-md shadow-blue-100"
          >
            Portal Login
          </Link>
        </div>
      </nav>
    </header>
  );
}