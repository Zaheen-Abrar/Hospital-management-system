import React from "react";
import Link from "next/link";
import { Icon } from "../../components/ui/Icon";

import InteractiveShuffler from "./InteractiveShuffler";

async function getCatalogData(searchQuery: string) {
  const cleanQuery = searchQuery.trim().toLowerCase();

  const liveAppointments = [
    { id: 201, doctorName: "Dr. Lutful Karim", appointmentDate: "2026-05-20", department: "Cardiology" },
    { id: 202, doctorName: "Dr. Shamima Parveen", appointmentDate: "2026-05-22", department: "Pediatrics" },
    { id: 203, doctorName: "Dr. Zaheen Abrar", appointmentDate: "2026-05-25", department: "Neurology" },
  ];

  const liveProducts = [
    { id: 101, name: "Premium Digital Blood Pressure Monitor", category: "Devices", price: "2,500 BDT", stock: "In Stock" },
    { id: 102, name: "Organic Multivitamin Capsules (60s)", category: "Supplements", price: "1,200 BDT", stock: "Low Stock" },
    { id: 103, name: "First-Aid Emergency Survival Kit", category: "Medical Supplies", price: "850 BDT", stock: "In Stock" },
  ];

  const mockDoctors = [
    { id: 1, name: "Dr. Lutful Karim", specialty: "Cardiologist", room: "Block A-201", available: "9 AM - 2 PM" },
    { id: 2, name: "Dr. Shamima Parveen", specialty: "Pediatrician", room: "Block C-104", available: "4 PM - 8 PM" },
    { id: 3, name: "Dr. Zaheen Abrar", specialty: "Neurologist", room: "Block B-410", available: "11 AM - 4 PM" },
  ];

  const filteredDoctors = mockDoctors.filter(
    (doc) =>
      !cleanQuery ||
      doc.name.toLowerCase().includes(cleanQuery) ||
      doc.specialty.toLowerCase().includes(cleanQuery),
  );

  const filteredProducts = liveProducts.filter(
    (prod) =>
      !cleanQuery ||
      prod.name.toLowerCase().includes(cleanQuery) ||
      prod.category.toLowerCase().includes(cleanQuery),
  );

  const filteredAppointments = liveAppointments.filter(
    (appt) =>
      !cleanQuery ||
      appt.doctorName.toLowerCase().includes(cleanQuery) ||
      appt.department.toLowerCase().includes(cleanQuery),
  );

  return {
    doctors: filteredDoctors,
    products: filteredProducts,
    appointments: filteredAppointments,
  };
}

// 2. Main Page Server Component
export default async function ServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ query?: string }>;
}) {
  const resolvedParams = await searchParams;
  const currentSearch = resolvedParams.query || "";

  const { doctors, products, appointments } = await getCatalogData(currentSearch);
  const totalResultsCount = doctors.length + products.length + appointments.length;

  return (
    <div className="min-h-screen bg-page text-t1">
      {/* HEADER NAV BANNER */}
      <header className="flex items-center justify-between border-b border-border bg-surface px-4 py-5 md:px-8">
        <div>
          <h1 className="text-lead font-bold text-t1">
            Balaka<span className="text-primary">CARE</span>
          </h1>
          <p className="mt-0.5 text-caption font-medium text-t3">Public catalog ecosystem</p>
        </div>
        <Link
          href="/dashboard"
          className="inline-flex h-10 items-center justify-center rounded-sm bg-primary px-4 text-small font-medium text-primary-fg transition-colors hover:bg-primary-hover"
        >
          Go to patient portal
        </Link>
      </header>

      <main className="mx-auto max-w-[1200px] space-y-8 p-4 md:p-8">
        {/* Carousel Visuals */}
        <section className="relative overflow-hidden rounded-lg bg-primary p-6 text-primary-fg shadow-2 md:p-8">
          <InteractiveShuffler />
        </section>

        {/* SEARCH FILTER BOX */}
        <section className="rounded-lg border border-border bg-surface p-5">
          <h3 className="mb-3 text-h3 font-bold text-t1">Search system registry</h3>
          <form method="GET" action="/services" className="flex gap-3">
            <input
              type="text"
              name="query"
              defaultValue={currentSearch}
              placeholder="Type a doctor name, product keyword, or appointment slot..."
              className="h-12 flex-1 rounded-sm border border-border bg-surface px-3 text-body text-t1 outline-none transition-colors placeholder:text-t3 focus:border-primary"
            />
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-primary px-6 font-medium text-primary-fg transition-colors hover:bg-primary-hover"
            >
              <Icon name="search" size={16} />
              Search
            </button>
          </form>
        </section>

        {/* SEARCH RESULT ALERT BLOCK */}
        {currentSearch && totalResultsCount === 0 && (
          <div className="flex items-center gap-3 rounded-md border border-warning-bg bg-warning-bg px-4 py-4 text-small font-medium text-warning">
            <Icon name="alert" size={18} className="shrink-0" />
            <span>The service you searched for isn&#8217;t available right now.</span>
          </div>
        )}

        {/* DATA DISPLAY LAYOUT */}
        {totalResultsCount > 0 && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* DOCTORS SCHEDULING BLOCK */}
            <div className="flex flex-col rounded-lg border border-border bg-surface p-5">
              <h2 className="mb-4 flex items-center gap-2 text-h3 font-bold text-t1">
                <Icon name="stethoscope" size={20} className="text-primary" />
                Doctors directory
              </h2>
              <div className="flex-1 space-y-3">
                {doctors.map((doc) => (
                  <div key={doc.id} className="rounded-md bg-primary-tint/40 p-4">
                    <h4 className="font-bold text-t1">{doc.name}</h4>
                    <p className="text-caption font-semibold text-primary">{doc.specialty}</p>
                    <p className="mt-2 text-caption font-medium text-t3">
                      Room: {doc.room} | Hours: {doc.available}
                    </p>
                  </div>
                ))}
                {doctors.length === 0 && (
                  <p className="py-4 text-center text-small italic text-t3">
                    No matching physicians found.
                  </p>
                )}
              </div>
            </div>

            {/* LIVE PRODUCTS INVENTORY BLOCK */}
            <div className="flex flex-col rounded-lg border border-border bg-surface p-5">
              <h2 className="mb-4 flex items-center gap-2 text-h3 font-bold text-t1">
                <Icon name="box" size={20} className="text-primary" />
                Clinical products
              </h2>
              <div className="flex-1 space-y-3">
                {products.map((prod) => (
                  <div
                    key={prod.id}
                    className="flex items-center justify-between gap-3 rounded-md bg-surface-sunken p-4"
                  >
                    <div className="min-w-0">
                      <h4 className="font-bold text-small text-t1">{prod.name}</h4>
                      <span className="mt-1 inline-block rounded-pill bg-surface border border-border px-2 py-0.5 text-caption font-bold text-t3">
                        {prod.category}
                      </span>
                    </div>
                    <p className="whitespace-nowrap text-small font-bold text-t1">{prod.price}</p>
                  </div>
                ))}
                {products.length === 0 && (
                  <p className="py-4 text-center text-small italic text-t3">
                    No matching inventory items found.
                  </p>
                )}
              </div>
            </div>

            {/* LIVE APPOINTMENTS DIALOG BLOCK */}
            <div className="flex flex-col rounded-lg border border-border bg-surface p-5">
              <h2 className="mb-4 flex items-center gap-2 text-h3 font-bold text-t1">
                <Icon name="calendar" size={20} className="text-primary" />
                Registered sessions
              </h2>
              <div className="flex-1 space-y-3">
                {appointments.map((appt) => (
                  <div
                    key={appt.id}
                    className="flex items-center justify-between gap-3 rounded-md bg-success-bg p-4"
                  >
                    <div>
                      <h4 className="font-bold text-small text-t1">{appt.doctorName}</h4>
                      <p className="text-caption font-medium text-t2">{appt.department} unit</p>
                    </div>
                    <span className="whitespace-nowrap rounded-pill border border-border bg-surface px-2 py-1 text-caption font-bold text-t1">
                      {appt.appointmentDate}
                    </span>
                  </div>
                ))}
                {appointments.length === 0 && (
                  <p className="py-4 text-center text-small italic text-t3">
                    No active schedule sessions found.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}