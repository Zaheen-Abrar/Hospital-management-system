"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";

export default function DynamicPatientView() {
  const params = useParams();
  const router = useRouter();
  const [patientData, setPatientData] = useState<any>(null);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (params?.id && token) {
      axios.get(`http://localhost:3000/patient/${params.id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => setPatientData(res.data?.data ? res.data.data : res.data))
      .catch(err => console.error("Error on dynamic route fetch:", err));
    }
  }, [params?.id]);

  return (
    <div className="min-h-screen bg-slate-900 text-white p-12">
      <button 
        onClick={() => router.push("/dashboard")} 
        className="mb-8 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm font-bold text-blue-400 transition-all"
      >
        ← Back to Main Dashboard
      </button>
      <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 max-w-2xl">
        <h1 className="text-2xl font-black mb-1 text-blue-400">PATIENT DETAILS</h1>
       {/*  <p className="text-xs text-slate-400 font-mono mb-6">Path: app/patient/[id]/page.tsx (ID: {params?.id})</p>*/}
        
        {patientData ? (
          <div className="space-y-4">
            <p><strong className="text-slate-400">Name:</strong> {patientData.name || patientData.fullName}</p>
            <p><strong className="text-slate-400">Email:</strong> {patientData.email}</p>
            <p><strong className="text-slate-400">Blood Group:</strong> {patientData.medicalRecord?.bloodGroup || "None"}</p>
            <p><strong className="text-slate-400">Allergies:</strong> {patientData.medicalRecord?.allergies || "None"}</p>
          </div>
        ) : (
          <p className="text-slate-500 animate-pulse">Loading secure profile data stream...</p>
        )}
      </div>
    </div>
  );
}