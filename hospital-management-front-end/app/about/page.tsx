import React from "react";
import Link from "next/link";



export default function AboutPage() {
  
  return (
    <div className="bg-white min-h-screen">
      {/* 1. Hero Section - Rendered on Server */}
      <section className="relative bg-blue-900 text-white py-24 px-6">
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-5xl font-extrabold mb-4 tracking-tight">
            About <span className="text-blue-400">Us</span>
          </h1>
          <nav className="flex justify-center gap-2 text-blue-200 font-medium">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span>About Us</span>
          </nav>
        </div>
      </section>

      {/* History */}
      <section className="py-20 px-6 container mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Visual Side */}
          <div className="lg:w-1/2 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=800" 
                alt="Balaka Pharmacy History" 
                className="w-full h-[450px] object-cover"
              />
            </div>
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 bg-blue-700 text-white p-8 rounded-2xl shadow-xl z-20">
              <p className="text-4xl font-bold">50+</p>
              <p className="text-sm uppercase tracking-widest font-semibold">Years of Care</p>
            </div>
          </div>

          {/* Content Side */}
          <div className="lg:w-1/2 space-y-6">
            <div className="inline-block px-4 py-1 bg-blue-50 text-blue-700 rounded-full font-bold text-sm uppercase tracking-wider">
              Our Legacy
            </div>
            <h2 className="text-4xl font-bold text-slate-900 leading-tight">
              A Tradition of <span className="text-blue-700">Trust Since 1974</span>
            </h2>
            <p className="text-slate-600 leading-relaxed text-lg">
              Balaka Pharmacy was established with a singular vision: to bridge the gap between quality healthcare and the community. For over five decades, we have remained committed to providing accessible healthcare solutions to those in need.
            </p>
            
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "Community Support Focus",
                "Authentic Medicine Guaranteed",
                "24/7 Healthcare Solutions",
                "Reliable Pharmacy Experts"
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3 text-slate-700 font-medium">
                  <span className="w-6 h-6 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-blue-900 py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div className="group">
              <p className="text-4xl font-bold mb-2 group-hover:scale-110 transition-transform">1974</p>
              <p className="text-blue-300 text-sm font-medium uppercase">Year Established</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">500k+</p>
              <p className="text-blue-300 text-sm font-medium uppercase">Medicines Delivered</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">10k+</p>
              <p className="text-blue-300 text-sm font-medium uppercase">Community Members</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">24/7</p>
              <p className="text-blue-300 text-sm font-medium uppercase">Service Availability</p>
            </div>
          </div>
        </div>
      </section>

      {/*  Goal */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-12">
           <div className="lg:w-1/2">
              <h3 className="text-2xl font-bold text-blue-900 mb-4 uppercase tracking-wide">Our Main Goal</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                Our primary objective is to satisfy the healthcare needs of local and global clients by ensuring that every person has access to life-saving medications. We don't just sell medicine; we offer a helping hand to the community.
              </p>
              <div className="p-6 bg-white rounded-xl shadow-sm border-l-4 border-blue-700 italic text-slate-500">
                "Healthcare is a right, not a privilege. Since 1974, Balaka Pharmacy has been making that right a reality."
              </div>
           </div>
           <div className="lg:w-1/2">
              <img 
                src="/images/balakalogo.png" 
                className="rounded-2xl shadow-xl" 
                alt="Community Healthcare"
              />
           </div>
        </div>
      </section>
    </div>
  );
}