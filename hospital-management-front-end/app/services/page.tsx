
import React from "react";
import Link from "next/link";
import axios from "axios"; 
import InteractiveShuffler from "./InteractiveShuffler"; 


async function getCatalogData(searchQuery: string) {
  const cleanQuery = searchQuery.trim().toLowerCase();
  
  
  let liveAppointments = [
    { id: 201, doctorName: "Dr. Lutful Karim", appointmentDate: "2026-05-20", department: "Cardiology" },
    { id: 202, doctorName: "Dr. Shamima Parveen", appointmentDate: "2026-05-22", department: "Pediatrics" },
    { id: 203, doctorName: "Dr. Zaheen Abrar", appointmentDate: "2026-05-25", department: "Neurology" }
  ];

  let liveProducts = [
    { id: 101, name: "Premium Digital Blood Pressure Monitor", category: "Devices", price: "2,500 BDT", stock: "In Stock" },
    { id: 102, name: "Organic Multivitamin Capsules (60s)", category: "Supplements", price: "1,200 BDT", stock: "Low Stock" },
    { id: 103, name: "First-Aid Emergency Survival Kit", category: "Medical Supplies", price: "850 BDT", stock: "In Stock" },
  ];

  const mockDoctors = [
    { id: 1, name: "Dr. Lutful Karim", specialty: "Cardiologist", room: "Block A-201", available: "9 AM - 2 PM" },
    { id: 2, name: "Dr. Shamima Parveen", specialty: "Pediatrician", room: "Block C-104", available: "4 PM - 8 PM" },
    { id: 3, name: "Dr. Zaheen Abrar", specialty: "Neurologist", room: "Block B-410", available: "11 AM - 4 PM" },
  ];
/*
  try {
 
   
    
    const apptRes = await axios.get(`http://localhost:3000/patient/appointment`, {
      params: { search: cleanQuery },
      headers: { 'Cache-Control': 'no-cache', 'Pragma': 'no-cache' }
    });
    if (apptRes.status === 200) liveAppointments = apptRes.data;
    
    const prodRes = await axios.get(`http://localhost:3000/products`, {
      params: { search: cleanQuery },
      headers: { 'Cache-Control': 'no-cache', 'Pragma': 'no-cache' }
    });
    if (prodRes.status === 200) liveProducts = prodRes.data;
    
  } catch (err) {
    console.error("Backend connection offline, running fallback filtering:", err);
    
  }
*/
  // Filter lists based on matches
  const filteredDoctors = mockDoctors.filter(doc => 
    !cleanQuery || doc.name.toLowerCase().includes(cleanQuery) || doc.specialty.toLowerCase().includes(cleanQuery)
  );

  const filteredProducts = liveProducts.filter(prod => 
    !cleanQuery || prod.name.toLowerCase().includes(cleanQuery) || prod.category.toLowerCase().includes(cleanQuery)
  );

  const filteredAppointments = liveAppointments.filter(appt => 
    !cleanQuery || appt.doctorName.toLowerCase().includes(cleanQuery) || appt.department.toLowerCase().includes(cleanQuery)
  );

  return { 
    doctors: filteredDoctors, 
    products: filteredProducts, 
    appointments: filteredAppointments 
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
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      
      {/* HEADER NAV BANNER */}
      <header className="bg-blue-950 text-white py-6 px-12 flex justify-between items-center shadow-md">
        <div>
          <h1 className="text-2xl font-black tracking-tight">BALAKA<span className="text-blue-400">CARE</span></h1>
          <p className="text-xs text-blue-300 font-bold tracking-widest uppercase">Public Catalog Ecosystem</p>
        </div>
        <Link href="/dashboard" className="px-5 py-2.5 bg-blue-700 hover:bg-blue-600 rounded-xl font-bold text-sm transition-all shadow-md">
          Go To Patient Portal →
        </Link>
      </header>

      <main className="max-w-7xl mx-auto p-8 space-y-12">
        
        {/* Carousel Visuals */}
        <section className="bg-gradient-to-r from-blue-900 to-indigo-950 rounded-3xl p-8 shadow-xl text-white relative overflow-hidden">
          <InteractiveShuffler />
        </section>

        {/* SEARCH FILTER BOX */}
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-3">Search System Registry</h3>
          <form method="GET" action="/services" className="flex gap-4">
            <input 
              type="text" 
              name="query"
              defaultValue={currentSearch}
              placeholder="Type Doctor name, product keyword, or appointment slots..." 
              className="flex-1 p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 font-medium text-slate-700"
            />
            <button type="submit" className="px-8 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded-xl transition-all shadow-md">
              Search Catalog
            </button>
          </form>
        </section>

        {/* SEARCH RESULT ALERT BLOCK */}
        {currentSearch && totalResultsCount === 0 && (
          <div className="p-8 bg-amber-50 border-2 border-amber-200 rounded-2xl text-center shadow-sm">
            <span className="text-4xl">⚠️</span>
            <h2 className="text-xl font-black text-amber-900 mt-2">Search Result Alert</h2>
            <p className="text-amber-700 font-bold mt-1 text-md">The entered service isn't available now.</p>
          </div>
        )}

        {/* DATA DISPLAY LAYOUT */}
        {totalResultsCount > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* DOCTORS SCHEDULING BLOCK */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col">
              <h2 className="text-lg font-black text-slate-800 mb-4 flex items-center gap-2">🩺 Doctors Directory</h2>
              <div className="space-y-4 flex-1">
                {doctors.map((doc) => (
                  <div key={doc.id} className="p-4 bg-blue-50/40 rounded-xl border border-blue-50">
                    <h4 className="font-bold text-slate-900">{doc.name}</h4>
                    <p className="text-xs text-blue-600 font-bold uppercase tracking-wider">{doc.specialty}</p>
                    <p className="text-xs font-semibold text-slate-400 mt-2">Room: {doc.room} | Hours: {doc.available}</p>
                  </div>
                ))}
                {doctors.length === 0 && (
                  <p className="text-slate-400 text-xs italic py-4 text-center">No matching physicians found.</p>
                )}
              </div>
            </div>

            {/* LIVE PRODUCTS INVENTORY BLOCK */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col">
              <h2 className="text-lg font-black text-slate-800 mb-4 flex items-center gap-2">📦 Clinical Products</h2>
              <div className="space-y-4 flex-1">
                {products.map((prod) => (
                  <div key={prod.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center">
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">{prod.name}</h4>
                      <span className="text-[10px] bg-slate-200 text-slate-600 px-2 py-0.5 rounded font-bold uppercase mt-1 inline-block">{prod.category}</span>
                    </div>
                    <p className="font-black text-sm text-slate-800 tracking-tight whitespace-nowrap">{prod.price}</p>
                  </div>
                ))}
                {products.length === 0 && (
                  <p className="text-slate-400 text-xs italic py-4 text-center">No matching inventory items found.</p>
                )}
              </div>
            </div>

            {/* LIVE APPOINTMENTS DIALOG BLOCK */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col">
              <h2 className="text-lg font-black text-slate-800 mb-4 flex items-center gap-2">📅 Registered Sessions</h2>
              <div className="space-y-4 flex-1">
                {appointments.map((appt) => (
                  <div key={appt.id} className="p-4 bg-emerald-50/30 rounded-xl border border-emerald-100 flex justify-between items-center">
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">{appt.doctorName}</h4>
                      <p className="text-xs text-emerald-700 font-medium">{appt.department} Unit</p>
                    </div>
                    <span className="text-[10px] bg-white border border-emerald-200 text-emerald-800 px-2 py-1 rounded font-mono font-bold whitespace-nowrap">{appt.appointmentDate}</span>
                  </div>
                ))}
                {appointments.length === 0 && (
                  <p className="text-slate-400 text-xs italic py-4 text-center">No active schedule sessions found.</p>
                )}
              </div>
            </div>

          </div>
        )}

      </main>
    </div>
  );
}