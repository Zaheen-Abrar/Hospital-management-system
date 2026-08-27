import React from "react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-surface">
      {/* 1. Hero Section */}
      <section className="relative bg-primary px-6 py-24 text-center text-primary-fg">
        <div className="mx-auto container relative z-10">
          <h1 className="mb-4 text-h1 font-extrabold tracking-tight">
            About <span className="opacity-80">us</span>
          </h1>
          <nav className="flex justify-center gap-2 text-small font-medium text-primary-fg/70">
            <Link href="/" className="transition-opacity hover:opacity-100">
              Home
            </Link>
            <span>/</span>
            <span>About us</span>
          </nav>
        </div>
      </section>

      {/* History */}
      <section className="container mx-auto px-6 py-20">
        <div className="flex flex-col items-center gap-16 lg:flex-row">
          {/* Visual Side */}
          <div className="relative lg:w-1/2">
            <div className="relative z-10 overflow-hidden rounded-lg border-8 border-surface bg-surface shadow-2">
              <img
                src="https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=800"
                alt="Balaka Pharmacy history"
                className="h-[450px] w-full object-cover"
              />
            </div>
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 z-20 rounded-lg bg-primary p-8 text-center text-primary-fg shadow-2">
              <p className="text-h1 font-bold">50+</p>
              <p className="text-caption font-semibold uppercase tracking-widest">
                Years of care
              </p>
            </div>
          </div>

          {/* Content Side */}
          <div className="space-y-6 lg:w-1/2">
            <div className="inline-block rounded-pill bg-primary-tint px-4 py-1 text-small font-bold text-primary">
              Our legacy
            </div>
            <h2 className="text-h1 font-bold leading-tight text-t1">
              A tradition of <span className="text-primary">trust since 1974</span>
            </h2>
            <p className="text-lead leading-body text-t2">
              Balaka Pharmacy was established with a singular vision: to bridge the gap
              between quality healthcare and the community. For over five decades, we have
              remained committed to providing accessible healthcare solutions to those in
              need.
            </p>

            <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {[
                "Community support focus",
                "Authentic medicine guaranteed",
                "24/7 healthcare solutions",
                "Reliable pharmacy experts",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 font-medium text-t2">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-tint text-primary">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-primary py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 gap-8 text-center text-primary-fg md:grid-cols-4">
            <div>
              <p className="mb-2 text-h1 font-bold">1974</p>
              <p className="text-small font-medium text-primary-fg/70">Year established</p>
            </div>
            <div>
              <p className="mb-2 text-h1 font-bold">500k+</p>
              <p className="text-small font-medium text-primary-fg/70">Medicines delivered</p>
            </div>
            <div>
              <p className="mb-2 text-h1 font-bold">10k+</p>
              <p className="text-small font-medium text-primary-fg/70">Community members</p>
            </div>
            <div>
              <p className="mb-2 text-h1 font-bold">24/7</p>
              <p className="text-small font-medium text-primary-fg/70">Service availability</p>
            </div>
          </div>
        </div>
      </section>

      {/* Goal */}
      <section className="bg-page py-24">
        <div className="container mx-auto flex flex-col items-center gap-12 px-6 lg:flex-row">
          <div className="lg:w-1/2">
            <h3 className="mb-4 text-h2 font-bold text-t1">Our main goal</h3>
            <p className="mb-6 leading-body text-t2">
              Our primary objective is to satisfy the healthcare needs of local and global
              clients by ensuring that every person has access to life-saving medications.
              We don&#8217;t just sell medicine; we offer a helping hand to the community.
            </p>
            <div className="rounded-md border-l-4 border-primary bg-surface p-6 italic text-t2 shadow-1">
              &#8220;Healthcare is a right, not a privilege. Since 1974, Balaka Pharmacy has
              been making that right a reality.&#8221;
            </div>
          </div>
          <div className="lg:w-1/2">
            <img src="/images/balakalogo.png" className="rounded-lg shadow-1" alt="Community healthcare" />
          </div>
        </div>
      </section>
    </div>
  );
}