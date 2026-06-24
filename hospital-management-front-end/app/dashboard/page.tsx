"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function PatientDashboard() {
  const router = useRouter();
  const [patient, setPatient] = useState<any>(null);
  const [activeTab, setActiveTab] = useState("profile");
  const [loading, setLoading] = useState(true);

  // Form States
  const [apptData, setApptData] = useState({ doctorName: "", appointmentDate: "" });
  
  // Medical Data State
  const [medicalData, setMedicalData] = useState({ bloodGroup: "", allergies: "" });
  const [isUpdatingMedical, setIsUpdatingMedical] = useState(false);

  useEffect(() => {
    const patientId = localStorage.getItem("patientId");
    const token = localStorage.getItem("access_token");

    if (!patientId || !token || patientId === "undefined" || token === "undefined") {
      localStorage.clear();
      router.push("/login");
      return;
    }

    fetchPatientData(patientId, token);
  }, []);

  const fetchPatientData = async (id: string, token: string) => {
    try {
      const response = await axios.get(`http://localhost:3000/patient/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      const patientData = response.data?.data ? response.data.data : response.data;
      setPatient(patientData);
      
      if (patientData?.medicalRecord) {
        setMedicalData({
          bloodGroup: patientData.medicalRecord.bloodGroup || "",
          allergies: patientData.medicalRecord.allergies || ""
        });
      }
    } catch (error) {
      console.error("Failed to fetch data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Create appointment
  const handleBookAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = localStorage.getItem("patientId");
    const token = localStorage.getItem("access_token");

    if (!id || !token) return;

    try {
      await axios.post(
        `http://localhost:3000/patient/${id}/appointment`, 
        apptData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Appointment Booked Successfully!");
      setApptData({ doctorName: "", appointmentDate: "" });
      fetchPatientData(id, token);
    } catch (error: any) {
      alert("Error booking appointment: " + (error.response?.data?.message || "Unknown error"));
    }
  };

// Cancel appointment
const handleDeleteAppointment = async (appointmentId: number, doctorDisplay: string) => {
  const id = localStorage.getItem("patientId");
  const token = localStorage.getItem("access_token");

  if (!id || !token) return;

  const confirmCancel = window.confirm(`Are you sure you want to cancel your appointment with ${doctorDisplay}?`);
  if (!confirmCancel) return;

  const passwordEntered = window.prompt("Please enter your password to confirm cancellation:");
  if (passwordEntered === null) return; 
  if (!passwordEntered.trim()) {
    alert("Password cannot be empty.");
    return;
  }

  try {
    await axios.delete(`http://localhost:3000/patient/${id}/appointment/${appointmentId}`, {
      headers: { 
        Authorization: `Bearer ${token}`,
        'x-confirm-password': passwordEntered
      }
    });

    alert("Appointment Cancelled Successfully!");
    fetchPatientData(id, token); 
  } catch (error: any) {
    alert("Error deleting appointment: " + (error.response?.data?.message || "Unknown error"));
  }
};

  const handlePatchMedical = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = localStorage.getItem("patientId");
    const token = localStorage.getItem("access_token");

    if (!id || !token) return;
    setIsUpdatingMedical(true);

    try {
      await axios.patch(
        `http://localhost:3000/patient/${id}/medical-record`, 
        medicalData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      alert("Medical Record Updated Successfully!");
      fetchPatientData(id, token);
    } catch (error: any) {
      alert("Error updating records: " + (error.response?.data?.message || "Unknown error"));
    } finally {
      setIsUpdatingMedical(false);
    }
  };


  const handleViewDynamicProfile = () => {
    const id = localStorage.getItem("patientId");
    if (id) {
      router.push(`/patient/${id}`);
    }
  };

  const rawName = patient?.name || patient?.fullName || "";
  const firstName = rawName ? rawName.split(" ")[0] : "User";

  if (loading) return <div className="flex justify-center items-center h-screen text-blue-700 font-bold">Connecting to Balaka Care Systems...</div>;

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      {/* Sidebar */}
      <aside className="w-72 bg-blue-900 text-white p-8 flex flex-col shadow-2xl">
        <div className="mb-12">
          <h1 className="text-2xl font-black tracking-tighter">BALAKA<span className="text-blue-400">CARE</span></h1>
          <p className="text-xs text-blue-300 mt-1 uppercase tracking-widest font-bold">Patient Portal</p>
        </div>
        
        <nav className="space-y-2 flex-1">
          {[
            { id: "profile", label: "My Profile", icon: "👤" },
            { id: "appointments", label: "Appointments", icon: "📅" },
            { id: "medical", label: "Medical Records", icon: "🏥" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all font-semibold ${
                activeTab === item.id ? "bg-blue-700 shadow-lg scale-105" : "hover:bg-blue-800 text-blue-100"
              }`}
            >
              <span>{item.icon}</span> {item.label}
            </button>
          ))}
        </nav>

        <button
          onClick={handleViewDynamicProfile}
          className="mb-4 w-full p-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl transition-all font-bold text-sm text-center shadow-md shadow-emerald-900/20"
        >
           View Profile
        </button>

        <button 
          onClick={() => { localStorage.clear(); router.push("/login"); }}
          className="p-4 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white rounded-xl transition-all font-bold"
        >
          Logout
        </button>
      </aside>

      {/* Main Panel */}
      <main className="flex-1 p-12 overflow-y-auto">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl font-bold text-slate-800">Hello, {firstName}</h2>
            <p className="text-slate-500 font-medium">Manage your healthcare solutions effectively.</p>
          </div>
          <div className="flex items-center gap-4 bg-white p-3 rounded-2xl shadow-sm">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold text-sm">
              {firstName.charAt(0)}
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-slate-700">{patient?.email}</p>
              <p className="text-xs text-blue-600 font-bold">Verified Patient</p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          {/* Profile tab layout */}
          {activeTab === "profile" && (
            <div className="xl:col-span-2 space-y-8">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <h3 className="text-xl font-bold text-slate-800 mb-6">Personal Details</h3>
                <div className="grid grid-cols-2 gap-y-8 gap-x-12">
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Full Name</label>
                    <p className="text-lg text-slate-700 font-medium">{rawName || "N/A"}</p>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Phone Number</label>
                    <p className="text-lg text-slate-700 font-medium">{patient?.phone || "N/A"}</p>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">NID Number</label>
                    <p className="text-lg text-slate-700 font-medium">{patient?.nidNumber || "N/A"}</p>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Gender / Age</label>
                    <p className="text-lg text-slate-700 font-medium">{patient?.gender || "N/A"} / {patient?.age || "N/A"} Years</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Appointments tab layout */}
          {activeTab === "appointments" && (
            <div className="xl:col-span-2 space-y-8">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-blue-100">
                <h3 className="text-xl font-bold text-blue-900 mb-6">New Appointment</h3>
                <form onSubmit={handleBookAppointment} className="grid grid-cols-2 gap-4">
                  <input 
                    type="text" 
                    placeholder="Doctor Name" 
                    className="p-4 bg-slate-50 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 border border-slate-100"
                    value={apptData.doctorName}
                    onChange={(e) => setApptData({...apptData, doctorName: e.target.value})}
                    required
                  />
                  <input 
                    type="date" 
                    className="p-4 bg-slate-50 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 border border-slate-100 text-slate-500"
                    value={apptData.appointmentDate}
                    onChange={(e) => setApptData({...apptData, appointmentDate: e.target.value})}
                    required
                  />
                  <button className="col-span-2 bg-blue-700 text-white p-4 rounded-xl font-bold hover:bg-blue-800 transition-all shadow-lg shadow-blue-100">
                    Confirm Appointment
                  </button>
                </form>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <h3 className="text-xl font-bold text-slate-800 mb-6">Upcoming Schedule</h3>
                <div className="space-y-4">
                  {patient?.appointments?.map((appt: any) => (
                    <div key={appt.id} className="flex items-center justify-between p-4 bg-blue-50/50 rounded-2xl border border-blue-100">
                      <div>
                        <p className="font-bold text-slate-800">Dr. {appt.doctorName}</p>
                        <p className="text-sm text-slate-500">{appt.appointmentDate}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="px-4 py-1 bg-white border border-blue-200 text-blue-700 rounded-full text-xs font-bold uppercase">
                          Confirmed
                        </span>
                        <button
                          onClick={() => handleDeleteAppointment(appt.id, `Dr. ${appt.doctorName}`)}
                          className="px-4 py-1 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-full text-xs font-bold transition-all shadow-sm"
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    </div>
                  ))}
                  {(!patient?.appointments || patient.appointments.length === 0) && (
                    <p className="text-slate-400 text-center italic py-4">No appointments found.</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Medical records tab layout */}
          {activeTab === "medical" && (
            <div className="xl:col-span-2 space-y-8">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-slate-800">Update Medical Record</h3>
                  <p className="text-xs text-slate-400 mt-1">update your medical records</p>
                </div>
                
                <form onSubmit={handlePatchMedical} className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="text-xs font-bold text-slate-500 block mb-2">Blood Group</label>
                      <select 
                        className="w-full p-4 bg-slate-50 rounded-xl border border-slate-100 outline-none focus:ring-2 focus:ring-blue-500 text-slate-700"
                        value={medicalData.bloodGroup}
                        onChange={(e) => setMedicalData({...medicalData, bloodGroup: e.target.value})}
                        required
                      >
                        <option value="">Select Group</option>
                        {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map(g => <option key={g} value={g}>{g}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-500 block mb-2">Known Allergies</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Peanuts, Penicillin"
                        className="w-full p-4 bg-slate-50 rounded-xl border border-slate-100 outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 font-medium"
                        value={medicalData.allergies}
                        onChange={(e) => setMedicalData({...medicalData, allergies: e.target.value})}
                      />
                    </div>
                  </div>
                  <button 
                    type="submit" 
                    disabled={isUpdatingMedical}
                    className="w-full bg-blue-900 hover:bg-blue-950 text-white p-4 rounded-xl font-bold transition-all disabled:bg-slate-300"
                  >
                    {isUpdatingMedical ? "Patching Record Data..." : "sync medical-record"}
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* Metric layout card */}
          <div className="space-y-8">
             <div className="bg-blue-700 p-8 rounded-3xl text-white shadow-xl shadow-blue-100 relative overflow-hidden">
                <div className="relative z-10">
                  <p className="text-blue-200 text-sm font-bold uppercase tracking-widest">Active Status</p>
                  <p className="text-3xl font-bold mt-2 italic">Healthy</p>
                  <div className="mt-8 flex gap-2">
                    <span className="w-2 h-2 bg-blue-300 rounded-full"></span>
                    <span className="w-2 h-2 bg-blue-300 rounded-full opacity-50"></span>
                    <span className="w-2 h-2 bg-blue-300 rounded-full opacity-25"></span>
                  </div>
                </div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600 rounded-full -mr-16 -mt-16 opacity-50"></div>
             </div>
          </div>

        </div>
      </main>
    </div>
  );
}